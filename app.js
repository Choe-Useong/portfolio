 'use strict';
(function(){
  const main=document.getElementById('main');
  const iconMarkup={
    project:'<svg viewBox="0 0 56 56" aria-hidden="true"><rect x="7" y="9" width="42" height="37" rx="5"/><path d="M7 18h42M18 28l-6 5 6 5M38 28l6 5-6 5M31 25l-6 16"/></svg>',
    research:'<svg viewBox="0 0 56 56" aria-hidden="true"><path d="M8 9h17c5 0 8 3 8 8v31c0-5-3-8-8-8H8zM48 9H33v39c0-5 3-8 8-8h7z"/><path d="M14 17h11M14 24h11M39 18h4M39 25h4"/></svg>',
    awards:'<svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="23" r="13"/><path d="M21 35l-4 14 11-6 11 6-4-14M28 15l2.8 5.1 5.6.8-4 4 .9 5.6-5.3-2.8-5.2 2.8.9-5.6-4.1-4 5.7-.8z"/></svg>',
    certificate:'<svg viewBox="0 0 56 56" aria-hidden="true"><rect x="13" y="6" width="30" height="42" rx="4"/><path d="M20 18h16M20 26h16M20 34h7"/><circle cx="34" cy="35" r="5"/></svg>'
  };
  const categories={
    projects:{number:'01',eng:'PERSONAL PROJECTS',label:'개인 프로젝트',summary:'투자전략 연구·백테스트·자동매매 시스템',count:'1개 프로젝트',icon:'project',data:PORTFOLIO.projects.filter(item=>!item.hidden)},
    research:{number:'02',eng:'RESEARCH & PAPERS',label:'논문 및 연구',summary:'포트폴리오 연구, 주식 분류, 강화학습과 주가 예측',count:'6개 연구',icon:'research',data:PORTFOLIO.research},
    awards:{number:'03',eng:'CERTIFICATIONS & AWARDS',label:'자격증 및 수상',summary:'보유 자격증 4개와 학술·공모전 수상 2건',count:'자격증 4개 · 수상 2개',icon:'awards',data:PORTFOLIO.awards}
  };
  function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function wrap(type,id){return `#/${type}/${id}`;}
  function navigationControls(fallback){
    return `<nav class="page-navigation" aria-label="페이지 이동"><button type="button" class="nav-back" data-go-back data-fallback="${esc(fallback)}"><span aria-hidden="true">←</span> 뒤로가기</button><a class="nav-home" href="#/"><span aria-hidden="true">⌂</span> 홈으로</a></nav>`;
  }
  function breadcrumb(items){
    const fallback=[...items].reverse().find(x=>x.href)?.href || '#/';
    const crumbs=items.map((x,i)=>`${i?'<span class="sep" aria-hidden="true">/</span>':''}${x.href?`<a href="${esc(x.href)}">${esc(x.text)}</a>`:`<span aria-current="page">${esc(x.text)}</span>`}`).join('');
    return `${navigationControls(fallback)}<div class="breadcrumb" aria-label="현재 위치">${crumbs}</div>`;
  }
  function home(){
    const cards=Object.entries(categories).map(([key,c],i)=>`<a class="category-card motion-card ${key==='projects'?'category-card--recommended':''}" style="--stagger:${i}" href="#/${key}" aria-label="${esc(c.label)} 목록 보기"><div class="card-number"><span>${c.number} / ${c.eng}</span>${key==='projects'?'<span class="recommend-mark">추천</span>':'<span aria-hidden="true">↗</span>'}</div><div class="category-icon">${iconMarkup[c.icon]}</div><h3>${esc(c.label)}</h3><p>${esc(c.summary)}</p><div class="card-bottom"><span>${esc(c.count)}</span><span class="round-arrow" aria-hidden="true">→</span></div></a>`).join('');
    return `<section class="home-hero"><div><span class="eyebrow">PERSONAL PORTFOLIO</span><h1>최우성</h1><div class="latin-name">Useong Choe</div></div></section><section aria-labelledby="explore-title"><div class="section-bar"><h2 id="explore-title">경험 살펴보기</h2><p>원하는 항목을 선택해 상세 내용 확인</p></div><div class="category-grid">${cards}</div></section>`;
  }
  function pageHeader(eng,label,summary,count){return `<header class="page-head"><span class="eyebrow">${esc(eng)}</span><h1>${esc(label)}</h1><p>${esc(summary)}</p>${count?`<div class="page-count">${esc(count)}</div>`:''}</header>`;}
  function itemRows(items, key){return items.map((item,index)=>`<a class="list-item ${item.featured?'list-item--featured':''}" href="${wrap(key,item.id)}"><span class="list-index">${String(index+1).padStart(2,'0')}</span><div><h2 class="item-title">${item.featured?'<span class="featured-inline">대표 프로젝트 · 추천</span>':''}${esc(item.title)}</h2><p class="item-desc">${esc(item.short)}</p></div><div class="item-meta">${esc(item.date)}<br>${esc(item.affiliation)}</div><span class="list-arrow" aria-hidden="true">↗</span></a>${(item.children||[]).map(ch=>`<a class="list-subitem" href="${esc(ch.url)}"><span class="list-subitem-mark" aria-hidden="true">└</span><div><h3 class="item-title">${esc(ch.title)}</h3><p class="item-desc">${esc(ch.short)}</p></div><span class="list-arrow" aria-hidden="true">↗</span></a>`).join('')}`).join('');}
  function category(key){
    const c=categories[key];
    if(key==='awards')return awardsLanding();
    return `${breadcrumb([{text:'홈',href:'#/'},{text:c.label}])}${pageHeader(c.eng,c.label,c.summary,c.count)}<section class="item-list" aria-label="${esc(c.label)} 목록">${itemRows(c.data,key)}</section>`;
  }
  function subcard(id,icon,title,summary,count,index){return `<a class="sub-category-card motion-card" style="--stagger:${index}" href="#/awards/${id}"><div class="subcard-top"><span>${String(index+1).padStart(2,'0')} / ${esc(id.toUpperCase())}</span><span aria-hidden="true">↗</span></div><div class="subcard-icon">${iconMarkup[icon]}</div><h2>${esc(title)}</h2><p>${esc(summary)}</p><div class="subcard-footer"><span>${esc(count)}</span><span class="round-arrow" aria-hidden="true">→</span></div></a>`;}
  function awardsLanding(){return `${breadcrumb([{text:'홈',href:'#/'},{text:'자격증 및 수상'}])}${pageHeader('CERTIFICATIONS & AWARDS','자격증 및 수상','자격증 4개와 수상 2건','')}<div class="sub-category-grid" aria-label="자격증 또는 수상 선택">${subcard('certifications','certificate','자격증','취득 시기와 발급 기관','4개',0)}${subcard('recognition','awards','수상','학술 연구 및 공모전 수상','2개',1)}</div>`;}
  function certifications(){
    const rows=PORTFOLIO.certifications.map((it,i)=>`<div class="list-item cert-row"><span class="list-index">${String(i+1).padStart(2,'0')}</span><div><h2 class="item-title">${esc(it.title)}</h2><p class="item-desc">${esc(it.issuer)}</p></div><div class="item-meta">${esc(it.date)}</div></div>`).join('');
    return `${breadcrumb([{text:'홈',href:'#/'},{text:'자격증 및 수상',href:'#/awards'},{text:'자격증'}])}${pageHeader('CERTIFICATIONS','자격증','자격증 4개 · 취득 시기와 발급 기관','4개')}<section class="item-list" aria-label="자격증 목록">${rows}</section>`;
  }
  function recognition(){return `${breadcrumb([{text:'홈',href:'#/'},{text:'자격증 및 수상',href:'#/awards'},{text:'수상'}])}${pageHeader('AWARDS','수상','학술 연구 및 경제논문 공모전 수상 이력','2개')}<section class="item-list" aria-label="수상 목록">${itemRows(PORTFOLIO.awards,'awards/recognition')}</section>`;}
  function contentCard(c,index){return `<section class="detail-card"><div class="detail-card-heading"><h2>${esc(c.heading)}</h2><span>0${index+1}</span></div><ul class="bullet-group">${c.items.map(pair=>`<li><strong>${esc(pair[0])}</strong><p>${esc(pair[1])}</p></li>`).join('')}</ul></section>`;}
  function linkButtons(links){return links&&links.length?`<div class="detail-actions">${links.map(l=>`<a href="${esc(l.url)}" ${l.url.startsWith('#/')?'':'target="_blank" rel="noopener noreferrer"'}>${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join('')}</div>`:'';}
  function detail(key,id){
    const c=categories[key], item=c?.data.find(i=>i.id===id);if(!item)return notFound();
    if(key==='awards'){
      const content=(item.details||[['관련 내용',item.short]]).map(([t,d])=>`<li><strong>${esc(t)}</strong><p>${esc(d)}</p></li>`).join('');
      const awardSummary=item.abstract?`<section class="abstract-panel award-abstract-panel" aria-labelledby="award-paper-summary"><div class="abstract-side"><h2 id="award-paper-summary">수상작 논문 요약</h2></div><div class="abstract-main"><p>${esc(item.abstract)}</p>${item.summarySource?`<p class="summary-source">${esc(item.summarySource)}</p>`:''}${linkButtons(item.links)}</div></section>`:'';
      return `${breadcrumb([{text:'홈',href:'#/'},{text:'자격증 및 수상',href:'#/awards'},{text:'수상',href:'#/awards/recognition'},{text:item.title}])}<header class="detail-head award-detail"><div class="detail-meta"><span>${esc(item.date)}</span><span>${esc(item.affiliation)}</span></div><h1>${esc(item.title)}</h1><p class="detail-intro">${esc(item.short)}</p></header><section class="award-panel award-detail"><h2>주요 내용</h2><ul class="bullet-group">${content}</ul></section>${awardSummary}`;
    }
    const abstract=key==='research'&&item.abstract?`<section class="abstract-panel" aria-labelledby="paper-summary"><div class="abstract-side"><h2 id="paper-summary">논문 요약</h2><span class="summary-method">논문집 수록 요약을 바탕으로 정리</span></div><div class="abstract-main"><p>${esc(item.abstract)}</p>${linkButtons(item.links)}</div></section>`:'';
    function visualFallback(v){
      let inside='';
      if(v.altSteps?.length){inside=`<div class="visual-placeholder-steps">${v.altSteps.map((s,i)=>`<div class="visual-placeholder-step"><span>${String(i+1).padStart(2,'0')}</span><strong>${esc(s)}</strong></div>`).join('')}</div>`;}
      else if(v.altMetrics?.length){inside=`<div class="visual-placeholder-metrics">${v.altMetrics.map(([k,val])=>`<div><span>${esc(k)}</span><strong>${esc(val)}</strong></div>`).join('')}</div>`;}
      return `<div class="fallback-context"><span class="fallback-overline">${v.kind==='architecture'?'구조 요약':'성과 지표'}</span>${inside}</div>`;
    }
    function visualMedia(v){
      if(v.reportId){return `<div class="visual-image visual-image--metrics"><div class="visual-fallback">${visualFallback(v)}</div></div>`;}
      return `<div class="visual-image ${v.kind==='architecture'?'visual-image--architecture':''}"><a class="original-image-link ${v.kind==='architecture'?'is-loaded':''}" href="${esc(v.src)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(v.title)} 원본 크게 보기"><img src="${esc(v.src)}" alt="${esc(v.title)} · 원본 그림" loading="lazy"></a><div class="visual-fallback" ${v.kind==='architecture'?'hidden':''}>${visualFallback(v)}</div></div>`;
    }
    const visuals=key==='projects'&&Array.isArray(item.visuals)?`<section class="visual-section" aria-label="GitHub 공개 자료"><div class="visual-intro"><div><div class="overline">ORIGINAL MATERIALS</div><h2>GitHub 공개 자료</h2><p>${item.id==='quant'?'시스템 구조도, 백테스트 작업 흐름, 시장별 전략 성과 요약':'공시 데이터 기반 투자전략의 백테스트 그래프'}</p></div><a href="${esc(item.links?.[0]?.url||'#')}" target="_blank" rel="noopener noreferrer">저장소 보기 ↗</a></div>${item.id==='quant'?'<p class="visual-disclaimer">Rolling·Expanding 수치는 별도 Walk-Forward OOS 평가 결과이며 그래프는 상세 보고서에서 확인할 수 있음.</p>':''}<div class="visual-grid ${item.visuals.length===1?'visual-grid--single':''}">${item.visuals.map((v,i)=>`<figure class="visual-card ${i===0&&item.id==='quant'?'visual-card--wide':''}${v.layout==='flow'?' visual-card--wide visual-card--flow':''}">${visualMedia(v)}<figcaption><strong>${esc(v.title)}</strong><span>${esc(v.description)}</span>${v.reportId?`<a class="visual-report-link" href="#/projects/quant/report/${esc(v.reportId)}">백테스트 상세 보고서 <span aria-hidden="true">→</span></a>`:`<span class="zoom-help">이미지를 클릭해 크게 보기</span>`}</figcaption></figure>`).join('')}</div></section>`:'';
    const process=key==='projects'&&item.processSteps?.length?`<section class="process-section" aria-labelledby="project-process-title"><div class="process-head"><div><div class="overline">DATA & WORKFLOW</div><h2 id="project-process-title">${esc(item.processTitle)}</h2><p>${esc(item.processSummary)}</p></div><span class="process-count">${item.processSteps.length}단계</span></div><ol class="process-grid">${item.processSteps.map(([title,description],i)=>`<li class="process-step"><span class="process-index">${String(i+1).padStart(2,'0')}</span><h3>${esc(title)}</h3><p>${esc(description)}</p></li>`).join('')}</ol></section>`:'';
    const skills=`<section class="skills-panel" aria-label="관련 기술과 경험"><h2>관련 기술 · 역량</h2><div class="skill-tags">${item.skills.map(x=>`<span>${esc(x)}</span>`).join('')}</div></section>`;
    const flow=item.flow?`<section class="flow-panel" aria-label="프로젝트 처리 흐름"><h2>${esc(item.extraTitle||'구성')}</h2><div class="flow-steps">${item.flow.map(s=>`<div class="flow-step">${esc(s)}</div>`).join('')}</div></section>`:'';
    if(item.architecture){
      const figure=(v,cls)=>`<figure class="visual-card ${cls}"><div class="visual-image visual-image--architecture"><a class="original-image-link is-loaded" href="${esc(v.src)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(v.title)} 원본 크게 보기"><img src="${esc(v.src)}" alt="${esc(v.title)}"></a></div></figure>`;
      const caseCards=item.cases.map(x=>`<a class="case-card" href="${esc(x.url)}"><span class="case-market">${esc(x.market)}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p><span class="case-more">${esc(x.more||'상세 보고서')} <span aria-hidden="true">→</span></span></a>`).join('');
      const parts=item.parts.map((p,n)=>`<article class="part"><div class="part-head"><span class="part-no">${n+1}</span><h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">자세히 <span aria-hidden="true">↗</span></a></div><dl>${p.items.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></article>`).join('');
      return `${breadcrumb([{text:'홈',href:'#/'},{text:c.label,href:'#/'+key},{text:item.title}])}<header class="detail-head"><div class="detail-meta"><span class="featured-detail-label">대표 프로젝트</span><span>${esc(item.date)}</span><span>${esc(item.affiliation)}</span></div><h1>${esc(item.title)}</h1>${item.intro?`<p class="detail-intro">${esc(item.intro)}</p>`:''}${item.keyPoint?`<p class="key-point">${esc(item.keyPoint)}</p>`:''}${linkButtons(item.links)}</header><section class="system-section" aria-label="${esc(item.architecture.title)}">${figure(item.architecture,'')}</section><section class="system-section" aria-labelledby="coverage-title"><h2 id="coverage-title">${esc(item.coverage.title)}</h2><div class="coverage-wrap"><table class="coverage"><thead><tr>${item.coverage.head.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${item.coverage.rows.map(r=>`<tr>${r.map((v,n)=>n?`<td>${esc(v)}</td>`:`<th scope="row">${esc(v)}</th>`).join('')}</tr>`).join('')}</tbody></table></div></section><section class="system-section" aria-label="시스템 구성 요소"><div class="part-list">${parts}</div></section><section class="system-section" aria-labelledby="case-title"><h2 id="case-title">활용 사례</h2><div class="case-grid">${caseCards}</div></section><section class="system-section" aria-labelledby="docs-title"><h2 id="docs-title">문서</h2>${linkButtons(item.moreLinks)}</section>${skills}`;
    }
    return `${breadcrumb([{text:'홈',href:'#/'},{text:c.label,href:'#/'+key},{text:item.title}])}<header class="detail-head"><div class="detail-meta">${item.featured?'<span class="featured-detail-label">추천 · 대표 개인 프로젝트</span>':''}<span>${esc(item.date)}</span><span>${esc(item.affiliation)}</span>${item.conference?`<span>한국정보처리학회 ${esc(item.conference)}</span>`:''}</div><h1>${esc(item.title)}</h1><p class="detail-intro">${esc(item.intro)}</p>${key==='projects'?linkButtons(item.links):''}</header><section class="content-section" aria-label="${esc(item.title)} 주요 내용"><div class="overline">OVERVIEW</div><div class="detail-grid">${item.cards.map(contentCard).join('')}</div></section>${abstract}${process}${visuals}${skills}${item.processSteps?"":flow}`;
  }
  function reportIndexPage(){
  const reports=PORTFOLIO.quantReports||[];
  const cards=reports.map((r,i)=>`<a class="report-list-card" href="#/projects/quant/report/${esc(r.id)}"><span class="report-list-no">${String(i+1).padStart(2,'0')}</span><div><h2>${esc(r.title)}</h2><p>${esc(r.subtitle)}</p><span class="report-list-meta">${esc(r.period)} · ${esc(r.benchmarkLabel||'비교 기준')}: ${esc(r.benchmark)}</span></div><span class="report-list-arrow" aria-hidden="true">→</span></a>`).join('');
  return `${breadcrumb([{text:'홈',href:'#/'},{text:'개인 프로젝트',href:'#/projects'},{text:'퀀트 리서치·자동매매 시스템',href:'#/projects/quant'},{text:'백테스트 보고서'}])}<header class="page-head"><span class="eyebrow">BACKTEST & VALIDATION</span><h1>백테스트·검증 보고서</h1><p>전략별 매매 조건과 과거 성과, 통계적 검증 결과를 한곳에 정리</p><div class="page-count">${reports.length}개 전략 사례</div></header><section class="report-list" aria-label="전략별 백테스트 상세 보고서">${cards}</section>`;
}
  function reportDetailPage(id){
  const r=(PORTFOLIO.quantReports||[]).find(x=>x.id===id);
  if(!r)return notFound();
  const strategy=r.strategy.map(([k,v])=>`<div class="report-definition-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
  const metrics=r.metrics.map(([k,a,b])=>`<tr><th scope="row">${esc(k)}</th><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('');
  const valid=r.validation.map(([k,v])=>`<div class="report-definition-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
  const attribution=r.attribution?`<section class="report-section"><h2>성과 요인</h2><div class="attribution-grid">${r.attribution.map(t=>`<div><h3>${esc(t.title)}</h3><div class="report-table-scroll"><table class="report-metrics"><thead><tr>${t.head.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(([k,...v])=>`<tr><th scope="row">${esc(k)}</th>${v.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="report-footnote">${esc(t.note)}</p></div>`).join('')}</div></section>`:'';
  const source='https://github.com/Choe-Useong/quant-trading-system/blob/main/notes/strategy_examples.md#'+r.sourceAnchor;
  return `${breadcrumb([{text:'홈',href:'#/'},{text:'개인 프로젝트',href:'#/projects'},{text:'퀀트 시스템',href:'#/projects/quant'},{text:'백테스트 보고서',href:'#/projects/quant/reports'},{text:r.title}])}
    <article class="quant-report">
      <header class="report-header"><span class="eyebrow">BACKTEST CASE STUDY</span><h1>${esc(r.title)}</h1><p class="report-subtitle">${esc(r.subtitle)}</p><div class="report-date">${esc(r.period)} · ${esc(r.benchmarkLabel||'비교 기준')}: ${esc(r.benchmark)}</div></header>
      <section class="report-section"><h2>실험 개요</h2><p class="report-copy">${esc(r.overview)}</p></section>
      <section class="report-section"><h2>핵심 결과</h2><ul class="report-interpretation">${r.findings.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>
      <figure class="report-chart"><a href="${esc(r.image)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(r.title)} 그래프 크게 보기"><img src="${esc(r.image)}" alt="${esc(r.title)} 과거 성과 및 낙폭 그래프" loading="lazy"></a><figcaption>백테스트 그래프 · 클릭하면 원본 크기로 보기</figcaption></figure>
      <section class="report-section"><h2>전략 조건</h2><dl class="report-definitions">${strategy}</dl></section>
      <section class="report-section"><h2>전체 기간 백테스트 성과</h2><div class="report-table-scroll"><table class="report-metrics"><thead><tr><th scope="col">지표</th><th scope="col">${esc(r.caseLabel||'전략')}</th><th scope="col">${esc(r.benchmark)}</th></tr></thead><tbody>${metrics}</tbody></table></div><p class="report-footnote">${esc(r.metricsNote)}</p></section>
      ${attribution}
      <section class="report-section"><h2>검증</h2><dl class="report-definitions">${valid}</dl></section>
      <div class="report-end-links"><a href="#/projects/quant/reports">← 다른 전략 보고서</a><a href="${esc(source)}" target="_blank" rel="noopener noreferrer">GitHub 연구자료 확인 ↗</a></div>
    </article>`;
}
  // Index work page: the chart is drawn here (no chart library, like the rest of the site).
  // Daily levels live in assets/index_levels.js and are loaded only when this page opens.
  const INDEX_SERIES=[{key:'cap',name:'비중상한 지수',color:'#4a5a6c',width:1.8},{key:'value',name:'가치 지수',color:'#2b6cb0',width:2.4},{key:'kospi_tr',name:'코스피 총수익(직접 산출)',color:'#a7b3be',width:1.8}];
  const INDEX_RANGES=[{id:'all',label:'전체'},{id:'y2020',label:'2020년부터'},{id:'y2025',label:'2025년부터'},{id:'1y',label:'최근 1년'}];
  let indexState=null;
  function indexPage(){
    const w=PORTFOLIO.indexWork;
    const defs=rows=>rows.map(([k,v])=>`<div class="report-definition-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    const legend=INDEX_SERIES.map(s=>`<span class="index-legend-item"><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('');
    const buttons=INDEX_RANGES.map(r=>`<button type="button" class="index-range" data-index-range="${r.id}" aria-pressed="${r.id==='all'}">${esc(r.label)}</button>`).join('');
    return `${breadcrumb([{text:'홈',href:'#/'},{text:'개인 프로젝트',href:'#/projects'},{text:'퀀트 시스템',href:'#/projects/quant'},{text:w.title}])}
    <article class="quant-report index-report">
      <header class="report-header"><span class="eyebrow">INDEX DEVELOPMENT</span><h1>${esc(w.title)}</h1><p class="report-subtitle">${esc(w.subtitle)}</p><div class="report-date">${esc(w.period)}</div><p class="report-footnote">${esc(w.authorship)}</p></header>
      <section class="report-section"><h2>규칙</h2><dl class="report-definitions">${defs(w.rules)}</dl></section>
      <section class="report-section index-chart-section" aria-label="지수 추이">
        <div class="index-toolbar"><div class="index-legend">${legend}</div><div class="index-ranges" role="group" aria-label="기간 선택">${buttons}</div></div>
        <div class="index-chart" id="index-level-chart"><p class="index-loading">차트 불러오는 중</p></div>
        <h2 class="index-subhead">고점 대비 낙폭</h2>
        <div class="index-chart index-chart--dd" id="index-dd-chart"></div>
        <p class="report-footnote" id="index-range-note"></p>
      </section>
      <section class="report-section"><h2>성과</h2><div class="report-table-scroll"><table class="report-metrics index-metrics" id="index-metrics"></table></div><p class="report-footnote">${esc(w.metricsNote)}</p>
        <h3 class="index-subhead">${esc(w.capEffect.title)}</h3><div class="report-table-scroll"><table class="report-metrics index-metrics"><thead><tr>${w.capEffect.head.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${w.capEffect.rows.map(r=>`<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table></div><p class="report-footnote">${esc(w.capEffect.note)}</p></section>
      <section class="report-section"><h2>연도별 수익률</h2><div class="report-table-scroll"><table class="report-metrics index-annual" id="index-annual"></table></div><p class="report-footnote">${esc(w.annualNote)}</p></section>
      <section class="report-section"><h2>주요 작업</h2>${w.workGroups.map(g=>`<h3 class="index-subhead">${esc(g.title)}</h3><dl class="report-definitions">${defs(g.items)}</dl>`).join('')}</section>
      <section class="report-section"><h2>검증</h2><dl class="report-definitions">${defs(w.validation)}</dl><p class="report-footnote">${esc(w.validationNote)}</p></section>
      <section class="report-section"><h2>한계</h2><ul class="report-interpretation">${w.limits.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></section>
      <section class="report-section"><h2>방법론</h2><p class="report-copy">선정 규칙, 비중·상한 계산, 기업 변동 처리, 재무 자료 처리, 검증과 한계 전체</p>${methodButtons(w.methodLinks)}</section>
      <section class="report-section"><h2>코드·자료</h2>${linkButtons(w.links)}</section>
      <div class="report-end-links"><a href="#/projects/quant">← 퀀트 시스템</a><a href="#/projects/quant/index/method/cap">비중상한 지수 방법론 →</a><a href="#/projects/quant/index/method/value">가치 지수 방법론 →</a></div>
    </article>`;
  }
  function initIndexPage(){
    const ready=()=>{const d=window.INDEX_LEVELS;indexState={t:d.dates.map(x=>Date.UTC(Math.floor(x/1e4),Math.floor(x/100)%100-1,x%100)),d,range:'all',hover:null,view:null,anim:0,animating:false};drawIndex(false);drawAnnual();};
    if(window.INDEX_LEVELS){ready();return;}
    const s=document.createElement('script');s.src='assets/index_levels.js?v=20270101';s.onload=ready;
    s.onerror=()=>{const el=document.getElementById('index-level-chart');if(el)el.innerHTML='<p class="index-loading">차트 자료를 불러오지 못함</p>';};
    document.head.appendChild(s);
  }
  function rangeStart(t,id){
    const last=t.length-1;
    if(id==='all')return 0;
    // start from the previous close so the first day of the period counts as a return
    const cut=id==='1y'?t[last]-365*864e5:Date.UTC(id==='y2020'?2020:2025,0,1);
    let i=0;while(i<last&&t[i+1]<(id==='1y'?cut+1:cut))i++;return i;
  }
  function seriesStats(v,t,i0,i1){
    const days=(t[i1]-t[i0])/864e5,r=[];let peak=v[i0],mdd=0;
    for(let k=i0+1;k<=i1;k++){r.push(v[k]/v[k-1]-1);peak=Math.max(peak,v[k]);mdd=Math.min(mdd,v[k]/peak-1);}
    const mean=r.reduce((a,b)=>a+b,0)/r.length,sd=Math.sqrt(r.reduce((a,b)=>a+(b-mean)**2,0)/(r.length-1));
    return {end:1000*v[i1]/v[i0],total:v[i1]/v[i0]-1,cagr:Math.pow(v[i1]/v[i0],365.25/days)-1,vol:sd*Math.sqrt(252),mdd};
  }
  const pct=(x,d=1)=>`${(100*x).toFixed(d)}%`,num=x=>Math.round(x).toLocaleString('en-US');
  const fmtDate=ms=>{const d=new Date(ms);return `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')}`;};
  function niceTicks(lo,hi,n){const raw=(hi-lo)/n,mag=Math.pow(10,Math.floor(Math.log10(raw))),step=[1,2,2.5,5,10].map(m=>m*mag).find(s=>s>=raw);const out=[];for(let v=Math.floor(lo/step+1e-9)*step;v<=hi+1e-9;v+=step)out.push(+v.toFixed(10));return out;}
  // A view is the start time of the shown period plus the y ranges; switching periods tweens one view into the next.
  function targetView(range){
    const {t,d}=indexState,i0=rangeStart(t,range),i1=t.length-1;let hi=0,ddLo=0;
    INDEX_SERIES.forEach(s=>{const v=d[s.key];let pk=v[i0];for(let k=i0;k<=i1;k++){hi=Math.max(hi,1000*v[k]/v[i0]);pk=Math.max(pk,v[k]);ddLo=Math.min(ddLo,v[k]/pk-1);}});
    const lvTicks=niceTicks(0,hi,5),ddTicks=niceTicks(ddLo,0,3);
    return {ts:t[i0],lvTop:Math.max(lvTicks[lvTicks.length-1],hi),ddBottom:Math.min(ddTicks[0],ddLo),lvTicks,ddTicks};
  }
  // series rebased at a start time that may fall between two trading days (used while the view moves)
  function frameSeries(ts){
    const {t,d}=indexState,last=t.length-1;let k=0;while(k<last-1&&t[k+1]<=ts)k++;
    const f=Math.min(1,Math.max(0,(ts-t[k])/(t[k+1]-t[k]))),times=[ts];for(let j=k+1;j<=last;j++)times.push(t[j]);
    const lv={},dd={};
    INDEX_SERIES.forEach(s=>{const v=d[s.key],b=v[k]+(v[k+1]-v[k])*f,a=[1000],b2=[0];let pk=1000;for(let j=k+1;j<=last;j++){const x=1000*v[j]/b;a.push(x);pk=Math.max(pk,x);b2.push(x/pk-1);}lv[s.key]=a;dd[s.key]=b2;});
    return {times,lv,dd};
  }
  function renderView(view,ticksFrom){
    const f=frameSeries(view.ts);
    chart('index-level-chart',f.times,f.lv,{height:340,fmt:num,y0:0,y1:view.lvTop,ticks:ticksFrom.lvTicks,ends:true});
    chart('index-dd-chart',f.times,f.dd,{height:170,fmt:x=>pct(x,0),y0:view.ddBottom,y1:0,ticks:ticksFrom.ddTicks});
  }
  function drawIndex(animate){
    const st=indexState,target=targetView(st.range),from=st.view;
    cancelAnimationFrame(st.anim);st.animating=false;
    const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!animate||!from||reduce){st.view=target;renderView(target,target);}
    else{
      const t0=performance.now(),dur=450,ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;st.animating=true;
      const step=now=>{const a=Math.min(1,(now-t0)/dur),e=ease(a),mix=(p,q)=>p+(q-p)*e;
        st.view={ts:mix(from.ts,target.ts),lvTop:mix(from.lvTop,target.lvTop),ddBottom:mix(from.ddBottom,target.ddBottom),lvTicks:target.lvTicks,ddTicks:target.ddTicks};
        renderView(st.view,target);
        if(a<1)st.anim=requestAnimationFrame(step);else{st.view=target;st.animating=false;renderView(target,target);}};
      st.anim=requestAnimationFrame(step);
    }
    const {t,d}=st,i0=rangeStart(t,st.range),i1=t.length-1;
    document.getElementById('index-range-note').textContent=`${fmtDate(t[i0])} = 1,000으로 맞춘 값 · ${fmtDate(t[i0])} ~ ${fmtDate(t[i1])}`;
    const cols=INDEX_SERIES.map(s=>({s,m:seriesStats(d[s.key],t,i0,i1)}));
    const row=(label,fn)=>`<tr><th scope="row">${label}</th>${cols.map(c=>`<td>${fn(c.m)}</td>`).join('')}</tr>`;
    document.getElementById('index-metrics').innerHTML=`<thead><tr><th scope="col">지표</th>${cols.map(c=>`<th scope="col">${esc(c.s.name)}</th>`).join('')}</tr></thead><tbody>${row('구간 끝 지수값',m=>num(m.end))}${row('구간 수익률',m=>pct(m.total))}${row('연수익률',m=>pct(m.cagr,2))}${row('연변동성',m=>pct(m.vol,2))}${row('최대 낙폭',m=>pct(m.mdd,2))}</tbody>`;
    document.querySelectorAll('[data-index-range]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.indexRange===st.range)));
  }
  function drawAnnual(){
    const {t,d}=indexState,years=[],endIdx={};
    t.forEach((ms,i)=>{const y=new Date(ms).getUTCFullYear();if(!(y in endIdx))years.push(y);endIdx[y]=i;});
    const lastYear=years[years.length-1];
    const head=years.map(y=>`<th scope="col">${y}${y===years[0]?'<small>7~12월</small>':y===lastYear?`<small>~${fmtDate(t[t.length-1]).slice(5).replace('-','.')}</small>`:''}</th>`).join('');
    const body=INDEX_SERIES.map(s=>{const v=d[s.key];return `<tr><th scope="row">${esc(s.name)}</th>${years.map((y,n)=>{const a=n?v[endIdx[years[n-1]]]:v[0],r=v[endIdx[y]]/a-1;return `<td class="${r<0?'is-neg':''}">${(100*r).toFixed(1)}</td>`;}).join('')}</tr>`;}).join('');
    document.getElementById('index-annual').innerHTML=`<thead><tr><th scope="col">%</th>${head}</tr></thead><tbody>${body}</tbody>`;
  }
  function chart(id,tt,data,o){
    const box=document.getElementById(id);if(!box)return;
    const W=Math.max(300,box.clientWidth),H=o.height,narrow=W<560,L=narrow?40:52,R=narrow?74:100,T=12,B=26,PW=W-L-R,PH=H-T-B;
    const y0=o.y0,y1=o.y1,ticks=o.ticks.filter(v=>v>=y0-1e-9&&v<=y1+1e-9);
    const fx=ms=>L+PW*(ms-tt[0])/Math.max(1,tt[tt.length-1]-tt[0]),fy=v=>T+PH*(1-(v-y0)/(y1-y0));
    const clip=`${id}-clip`;let svg=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${id==='index-dd-chart'?'고점 대비 낙폭':'지수 추이'}"><defs><clipPath id="${clip}"><rect x="${L}" y="${T-2}" width="${PW}" height="${PH+4}"/></clipPath></defs>`;
    ticks.forEach(v=>{svg+=`<line x1="${L}" x2="${L+PW}" y1="${fy(v).toFixed(1)}" y2="${fy(v).toFixed(1)}" class="grid${v===0?' zero':''}"/><text x="${L-8}" y="${(fy(v)+4).toFixed(1)}" text-anchor="end" class="axis">${o.fmt(v)}</text>`;});
    const yA=new Date(tt[0]).getUTCFullYear(),yB=new Date(tt[tt.length-1]).getUTCFullYear(),span=yB-yA,stepY=span>6&&narrow?2:1;
    if(span>=1){for(let y=yA+1;y<=yB;y+=stepY){const x=fx(Date.UTC(y,0,1));svg+=`<text x="${x.toFixed(1)}" y="${H-7}" text-anchor="middle" class="axis">${y}</text>`;}}
    else{for(let m=0;m<12;m+=3){const ms=Date.UTC(yA,m,1);if(ms>tt[0]&&ms<tt[tt.length-1])svg+=`<text x="${fx(ms).toFixed(1)}" y="${H-7}" text-anchor="middle" class="axis">${yA}.${m+1}</text>`;}}
    // thin the path for drawing only; hover and tables use every day
    const step=Math.max(1,Math.floor(tt.length/(PW*1.5)));
    [...INDEX_SERIES].reverse().forEach(s=>{const v=data[s.key];let p='';for(let k=0;k<tt.length;k+=step)p+=`${k?'L':'M'}${fx(tt[k]).toFixed(1)},${fy(v[k]).toFixed(1)}`;p+=`L${fx(tt[tt.length-1]).toFixed(1)},${fy(v[v.length-1]).toFixed(1)}`;svg+=`<path clip-path="url(#${clip})" d="${p}" fill="none" stroke="${s.color}" stroke-width="${s.width}" stroke-linejoin="round"/>`;});
    if(o.ends){
      const ends=INDEX_SERIES.map(s=>({s,v:data[s.key][tt.length-1]})).sort((a,b)=>fy(a.v)-fy(b.v));let prev=-1e9;
      ends.forEach(e=>{const y=Math.max(fy(e.v),prev+30);prev=y;svg+=`<circle cx="${fx(tt[tt.length-1]).toFixed(1)}" cy="${fy(e.v).toFixed(1)}" r="3.5" fill="${e.s.color}" stroke="#fff" stroke-width="2"/><text x="${(L+PW+9).toFixed(1)}" y="${(y-1).toFixed(1)}" class="end-name">${esc(e.s.name)}</text><text x="${(L+PW+9).toFixed(1)}" y="${(y+13).toFixed(1)}" class="axis">${num(e.v)}</text>`;});
    }
    svg+=`<g class="hover" visibility="hidden"><line class="cross" y1="${T}" y2="${T+PH}"/>${INDEX_SERIES.map(s=>`<circle r="4" fill="${s.color}" stroke="#fff" stroke-width="2" data-k="${s.key}"/>`).join('')}</g><rect class="hit" x="${L}" y="${T}" width="${PW}" height="${PH}" fill="transparent"/></svg><div class="index-tip" hidden></div>`;
    box.innerHTML=svg;box.dataset.chart=JSON.stringify({L,PW});
    const g=box.querySelector('.hover'),tip=box.querySelector('.index-tip'),hit=box.querySelector('.hit');
    const show=ev=>{if(indexState&&indexState.animating)return;const r=hit.getBoundingClientRect(),x=Math.min(Math.max(ev.clientX-r.left,0),r.width),ms=tt[0]+(tt[tt.length-1]-tt[0])*x/r.width;let k=0,a=0,b=tt.length-1;while(a<b){const m=(a+b)>>1;if(tt[m]<ms)a=m+1;else b=m;}k=a>0&&ms-tt[a-1]<tt[a]-ms?a-1:a;
      const cx=fx(tt[k]);g.setAttribute('visibility','visible');g.querySelector('.cross').setAttribute('x1',cx);g.querySelector('.cross').setAttribute('x2',cx);
      g.querySelectorAll('circle').forEach(c=>{c.setAttribute('cx',cx);c.setAttribute('cy',fy(data[c.dataset.k][k]));});
      tip.hidden=false;tip.innerHTML=`<strong>${fmtDate(tt[k])}</strong>${INDEX_SERIES.map(s=>`<span><i style="background:${s.color}"></i>${esc(s.name)}<b>${o.fmt===num?num(data[s.key][k]):pct(data[s.key][k])}</b></span>`).join('')}`;
      const left=cx+14+tip.offsetWidth>W?cx-14-tip.offsetWidth:cx+14;tip.style.left=`${left}px`;tip.style.top=`${T+6}px`;};
    const hide=()=>{g.setAttribute('visibility','hidden');tip.hidden=true;};
    hit.addEventListener('pointermove',show);hit.addEventListener('pointerdown',show);hit.addEventListener('pointerleave',ev=>{if(ev.pointerType==='mouse')hide();});
  }
  document.addEventListener('click',event=>{const b=event.target.closest('[data-index-range]');if(!b||!indexState)return;indexState.range=b.dataset.indexRange;drawIndex(true);});
  let indexResize=0;window.addEventListener('resize',()=>{if(!indexState||!document.getElementById('index-level-chart'))return;clearTimeout(indexResize);indexResize=setTimeout(()=>drawIndex(false),150);});
  function methodButtons(links){return `<div class="detail-actions">${links.map(l=>`<a href="${esc(l.url)}">${esc(l.label)} <span aria-hidden="true">→</span></a>`).join('')}</div>`;}
  // Methodology pages: the full documents, converted by tools/build_index_methods.py into assets/index_methods.js.
  // Table-of-contents entries are buttons, because the hash is the page route here.
  function methodPage(kind){
    const other=kind==='cap'?{id:'value',label:'가치 지수 방법론'}:{id:'cap',label:'비중상한 지수 방법론'};
    return `${breadcrumb([{text:'홈',href:'#/'},{text:'개인 프로젝트',href:'#/projects'},{text:'퀀트 시스템',href:'#/projects/quant'},{text:'지수 개발',href:'#/projects/quant/index'},{text:kind==='cap'?'비중상한 지수 방법론':'가치 지수 방법론'}])}
    <div class="method-layout" id="method-root" data-kind="${kind}"><p class="index-loading">방법론 불러오는 중</p></div>
    <div class="report-end-links"><a href="#/projects/quant/index">← 지수 개발</a><a href="#/projects/quant/index/method/${other.id}">${esc(other.label)} →</a></div>`;
  }
  function initMethodPage(){
    const root=document.getElementById('method-root');if(!root)return;
    const ready=()=>{const m=window.INDEX_METHODS[root.dataset.kind];
      root.innerHTML=`<aside class="method-toc" aria-label="목차"><div class="overline">CONTENTS</div>${m.toc.map(x=>`<button type="button" data-method-goto="${esc(x.id)}">${esc(x.label)}</button>`).join('')}</aside><article class="method-body"><header class="report-header"><span class="eyebrow">METHODOLOGY</span><h1>${esc(m.title)}</h1></header>${m.html}</article>`;};
    if(window.INDEX_METHODS){ready();return;}
    const s=document.createElement('script');s.src='assets/index_methods.js?v=20270102d';s.onload=ready;
    s.onerror=()=>{root.innerHTML='<p class="index-loading">방법론을 불러오지 못함</p>';};document.head.appendChild(s);
  }
  document.addEventListener('click',event=>{const b=event.target.closest('[data-method-goto]');if(!b)return;document.getElementById(b.dataset.methodGoto)?.scrollIntoView({behavior:'smooth',block:'start'});});
  function about(){
    const e=PORTFOLIO.profile.education, activities=PORTFOLIO.profile.activities.map((it,i)=>`<article class="activity-item"><div class="activity-year">${esc(it.period)}</div><div><h3>${esc(it.name)}</h3><div class="activity-type">${esc(it.kind)}</div><ul>${it.items.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div></article>`).join('');
    return `${breadcrumb([{text:'홈',href:'#/'},{text:'소개'}])}${pageHeader('ABOUT','학력 및 활동','학력 · 연구실 활동 · 동아리 활동','')}<div class="profile-layout"><section class="profile-box"><div class="overline">EDUCATION</div><h2>학력</h2><div class="education-school">${esc(e.school)}</div><div class="education-major">${esc(e.major)} · ${esc(e.doubleMajor)}</div><div class="education-gpa">학점 <strong>${esc(e.gpa)}</strong></div></section><section class="profile-box"><div class="overline">EXPERIENCE & ACTIVITIES</div><h2>학술·동아리 활동</h2><div class="activity-list">${activities}</div></section></div>`;
  }
  function notFound(){return `${breadcrumb([{text:'홈',href:'#/'},{text:'페이지 없음'}])}<header class="page-head"><h1>페이지를 찾을 수 없습니다.</h1><p><a href="#/">홈으로 돌아가기 →</a></p></header>`;}
  function route(){
    const hash=decodeURIComponent(location.hash.replace(/^#\/?/,''));const tokens=hash.split('/').filter(Boolean);
    let page,navKey='home',title='최우성 · Portfolio';
    if(tokens.length===0){page=home();}
    else if(tokens.length===1 && tokens[0]==='about'){navKey='about';page=about();title='소개 · 최우성';}
    else if(tokens.length===1 && categories[tokens[0]]){navKey=tokens[0];page=category(navKey);title=`${categories[navKey].label} · 최우성`;}
    else if(tokens[0]==='awards' && tokens[1]==='certifications' && tokens.length===2){navKey='awards';page=certifications();title='자격증 · 최우성';}
    else if(tokens[0]==='awards' && tokens[1]==='recognition' && tokens.length===2){navKey='awards';page=recognition();title='수상 · 최우성';}
    else if(tokens[0]==='awards' && tokens[1]==='recognition' && tokens.length===3){navKey='awards';page=detail('awards',tokens[2]);title='수상 · 최우성';}
    else if(tokens.length===5 && tokens[0]==='projects' && tokens[1]==='quant' && tokens[2]==='index' && tokens[3]==='method' && (tokens[4]==='cap'||tokens[4]==='value')){navKey='projects';page=methodPage(tokens[4]);title=`${tokens[4]==='cap'?'비중상한 지수':'가치 지수'} 방법론 · 최우성`;}
    else if(tokens.length===3 && tokens[0]==='projects' && tokens[1]==='quant' && tokens[2]==='index'){navKey='projects';page=indexPage();title=`${PORTFOLIO.indexWork.title} · 최우성`;}
    else if(tokens.length===3 && tokens[0]==='projects' && tokens[1]==='quant' && tokens[2]==='reports'){navKey='projects';page=reportIndexPage();title='백테스트·검증 보고서 · 최우성';}
    else if(tokens.length===4 && tokens[0]==='projects' && tokens[1]==='quant' && tokens[2]==='report'){navKey='projects';page=reportDetailPage(tokens[3]);title='백테스트 상세 보고서 · 최우성';}
    else if(tokens.length===2 && categories[tokens[0]] && tokens[0]!=='awards'){navKey=tokens[0];page=detail(navKey,tokens[1]);const it=categories[navKey].data.find(x=>x.id===tokens[1]);title=it?`${it.title} · 최우성`:title;}
    else {page=notFound();}
    main.innerHTML=page;indexState=null;if(document.getElementById('index-level-chart'))initIndexPage();initMethodPage();main.classList.remove('page-enter');void main.offsetWidth;main.classList.add('page-enter');document.title=title;
    document.querySelectorAll('[data-nav]').forEach(link=>{if(link.dataset.nav===navKey)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
    window.scrollTo({top:0,behavior:'instant'});
  }
  document.addEventListener('load',event=>{const target=event.target;if(target?.tagName!=='IMG'||!target.closest('.visual-image'))return;target.closest('.original-image-link')?.classList.add('is-loaded');const fallback=target.closest('.visual-image').querySelector('.visual-fallback');if(fallback)fallback.hidden=true;},true);
  document.addEventListener('error',event=>{const target=event.target;if(target?.tagName!=='IMG'||!target.closest('.visual-image'))return;target.closest('.original-image-link')?.classList.remove('is-loaded');const fallback=target.closest('.visual-image').querySelector('.visual-fallback');if(fallback)fallback.hidden=false;},true);
  let inSiteNavigation=0;
  document.addEventListener('click',event=>{
    const btn=event.target.closest('[data-go-back]');
    if(!btn)return;
    event.preventDefault();
    if(inSiteNavigation>0 && history.length>1)history.back();
    else location.hash=btn.dataset.fallback||'#/';
  });
  window.addEventListener('hashchange',()=>{inSiteNavigation++;route();});route();
})();
