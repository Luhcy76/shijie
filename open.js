'use strict';
(async()=>{
 const key=location.hash.slice(1),slug=document.body.dataset.slug
 const fail=(a,b)=>{document.querySelector('h1').textContent=a;document.querySelector('p').textContent=b;document.querySelector('button').hidden=false}
 if(!/^[\w-]{43}$/.test(key))return fail('需要完整的个人链接','请使用收到的本科链接打开，保留 # 和后面所有字符。')
 try{
 const k=await crypto.subtle.importKey('raw',Uint8Array.from(atob(key.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0)),{name:'AES-GCM'},false,['decrypt'])
 const res=await fetch('./book.bin',{cache:'no-cache',referrerPolicy:'no-referrer'})
 if(!res.ok)throw Error()
 const encrypted=new Uint8Array(await res.arrayBuffer())
 const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv:encrypted.subarray(0,12),additionalData:new TextEncoder().encode('shijie/'+slug)},k,encrypted.subarray(12))
 if('serviceWorker' in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{})
 document.open();document.write(new TextDecoder().decode(clear));document.close()
 }catch(e){fail('暂时无法打开','请确认使用本学科的完整链接，并在网络正常时用系统浏览器重试。')}
})()
