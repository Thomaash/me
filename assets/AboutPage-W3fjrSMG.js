import{Cr as e,Ct as t,Dr as n,Er as r,Sr as i,Tr as a,Vr as o,Yr as s,li as c,mi as l,vr as u,wr as d,xr as f,y as p,zr as m}from"./js/app-BActTohs.js";import{n as h,t as g}from"./AppLogo-qFfwWunR.js";import{n as _,r as v,t as y}from"./VRow-RGQovXqP.js";var b={key:0},x=Object.assign({name:`BuildInfo`},{__name:`BuildInfo`,setup(e){let o=t(),u=`59f31e2d65298a2ce654bb29564483008a9975a7`;return(e,t)=>(m(),a(`section`,null,[t[4]||=i(`h3`,{class:`text-h6`},`Build`,-1),i(`p`,null,[r(` Build date: `+l(c(`2026-12-02T00:59:49.357Z`))+` `,1),t[1]||=i(`br`,null,null,-1),r(` Commit date: `+l(c(`2026-12-02T00:59:18.000Z`))+` `,1),t[2]||=i(`br`,null,null,-1),r(` Commit hash: `+l(c(u))+` `,1),t[3]||=i(`br`,null,null,-1),n(p,{class:`ma-2`,variant:`outlined`,color:`primary`,target:`_blank`,href:`https://github.com/Thomaash/me/commit/`+c(u)},{default:s(()=>[...t[0]||=[r(` Open on GitHub `,-1)]]),_:1},8,[`href`])]),c(o).isUpdateAvailable?(m(),a(`p`,b,` A new version is available and will be automatically installed when you close all open tabs. `)):d(``,!0)]))}}),S=`ISC License

Copyright (c) 2018-2026, Tomáš Vyčítal

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
`,C=[`textContent`],w=Object.assign({name:`AppLicense`},{__name:`AppLicense`,setup(e){let t=f(()=>S.split(/\n\n/g));return(e,n)=>(m(),a(`section`,null,[n[0]||=i(`h3`,{class:`text-h6`},`License`,-1),(m(!0),a(u,null,o(t.value,(e,t)=>(m(),a(`p`,{key:`license_p_`+t,textContent:l(e)},null,8,C))),128))]))}}),T={__name:`AboutPage`,setup(t){return(t,r)=>(m(),e(v,{"grid-list-md":``},{default:s(()=>[n(y,{wrap:``},{default:s(()=>[n(g),n(_,{cols:`12`},{default:s(()=>[n(h,{full:``})]),_:1}),n(_,{cols:`12`},{default:s(()=>[n(w)]),_:1}),n(_,{cols:`12`},{default:s(()=>[n(x)]),_:1})]),_:1})]),_:1}))}};export{T as default};