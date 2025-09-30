import {useEffect, useState} from 'react'
export default function useLocalStorage(key, initial){
  const [state,setState] = useState(()=>{ try{ const r=localStorage.getItem(key); return r? JSON.parse(r): initial }catch(e){return initial} })
  useEffect(()=>{ try{ localStorage.setItem(key, JSON.stringify(state)) }catch(e){} },[key,state])
  return [state,setState]
}
