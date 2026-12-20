function displayLanguage(){
 const lang = location.hash.slice(1)
 document.documentElement.lang = ['ko','en'].includes(lang) ? lang : navigator.language.startsWith('ko') ? 'ko' : 'en'
}
displayLanguage()
window.addEventListener('hashchange',displayLanguage)
document.addEventListener('click',event=>{
 const link=event.target.closest('a[data-page]')
 if(link) link.hash=document.documentElement.lang
})
