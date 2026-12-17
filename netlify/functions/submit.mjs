import {getStore} from '@netlify/blobs'
import {receive} from '../lib/intake.mjs'
export default async request=>{
  if(!/^[0-9a-f]{64}$/.test(Netlify.env.get('SW_INBOX_SHA256')))return new Response(null,{status:503})
  return receive(request,getStore({name:'website-inbox',consistency:'strong'}))
}
export const config={rateLimit:{action:'rate_limit',aggregateBy:['ip'],windowLimit:8,windowSize:60}}
