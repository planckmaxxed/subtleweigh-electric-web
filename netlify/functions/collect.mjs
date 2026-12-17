import {getStore} from '@netlify/blobs'
import {collect} from '../lib/intake.mjs'
export default async request=>collect(request,getStore({name:'website-inbox',consistency:'strong'}),Netlify.env.get('SW_INBOX_SHA256'))
