const el=()=>document.querySelector('#office-loading');
export const loadingProgress={show(){el().hidden=false;this.step(5,'準備載入引擎')},step(n,label){el().querySelector('progress').value=n;el().querySelector('output').textContent=n+'%';el().querySelector('p').textContent=label},hide(){el().hidden=true}};
