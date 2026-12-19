import {ref,onMounted} from 'vue'

// Save only the newest snapshot. Refuse stale writes from another tab.
export function useStarSave(pid:string,restore:(text:string)=>void){
 const key='stellar-recall:v1:'+pid
 const ready=ref(false),status=ref('正在读取存档')
 let previous:string|null=null
 let pending=''
 function sync(){
  try{
   const stored=localStorage.getItem(key)
   if(!ready.value){
    if(stored)restore(stored)
    previous=stored
    ready.value=true
   }
   if(previous!==stored){status.value='其他窗口已修改进度，请刷新';return}
   if(pending){
    localStorage.setItem(key,pending)
    previous=pending
    pending=''
   }
   status.value='已保存'
  }catch{status.value='本地存档不可用 · 点击重试'}
 }
 onMounted(sync)
 function save(text:string){pending=text;sync()}
 return {ready,status,sync,save}
}
