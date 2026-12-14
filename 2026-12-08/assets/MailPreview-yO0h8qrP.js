import{u as y,j as i,s as D}from"./main-B8IIje41.js";import{a3 as p,bh as $,p as m,fI as w,fH as E,fB as j,c6 as H,bP as N,bm as T}from"./data-Cv1If1ZU.js";import"./legal-MY2bw51m.js";import"./project-dossiers-Bf8Gjs-B.js";const u="#";function f(e){return`${m.nameFullZh} · ${e(m.licenseType)} · ${e("中央编号")} ${m.licenseNo}`}function S(e,a){const l=[{label:a("基金"),value:a(e.fundName)},{label:a(e.tradeType==="赎回"?"到账金额":"成交金额"),value:`${e.currency} ${p(e.amount)}`}];return e.shares>0&&l.push({label:a("份额"),value:`${$(e.shares)} ${a("份")}`}),e.nav>0&&l.push({label:a("确认净值"),value:String(e.nav)}),e.settleDate&&l.push({label:a("结算日期"),value:e.settleDate}),l.push({label:a("确认单编号"),value:e.statementNo}),{subject:`${a("交易确认单")} · ${e.statementNo}`,title:a("您的交易确认单"),intro:a("您在 {date} 的{type}已确认，确认单见附件。").replace("{date}",e.date).replace("{type}",a(e.tradeType||"认购")),rows:l,ctaLabel:a("查看并下载确认单"),ctaHref:u,note:a("附件已加密，解压密码为您的出生日期（YYYYMMDD）。下载入口 30 天内有效。"),footer:f(a)}}function k(e,a){const l=[{label:a("单据编号"),value:e.docNo}];e.fields.forEach(t=>{t.value&&l.push({label:a(t.label),value:String(t.value)})}),l.push({label:e.amountLabel,value:`${e.currency} ${e.type.startsWith("crypto")?F(e.amount):p(e.amount)}`});const o={deposit:a("您提交的入金已确认入账，回单见附件。"),withdraw:a("您的提现已打款，回单见附件。到账时间以收款银行处理为准。"),"crypto-deposit":a("您的充币已上账，回单见附件。"),"crypto-withdraw":a("您的提币已完成上链，回单见附件。")};return{subject:`${a(e.title)} · ${e.docNo}`,title:a(e.title),intro:o[e.type]||a("您的单据已生成，详见附件。"),rows:l,ctaLabel:a("查看回单"),ctaHref:u,note:a("附件已加密，解压密码为您的出生日期（YYYYMMDD）。如并非本人操作，请立即联系客户经理。"),footer:f(a)}}function B(e,a){const l=e.mandate?e.mandate.accounts.reduce((o,t)=>o+t.trades.length,0):0;return{subject:`${a("账户结单")} · ${e.from} – ${e.to}`,title:a("您的账户结单"),intro:a("您 {from} 至 {to} 的账户结单已生成，含余额、基金与委托成交、资金往来明细。").replace("{from}",e.from).replace("{to}",e.to),rows:[{label:a("结单期间"),value:`${e.from} – ${e.to}`},{label:a("期末资产总值"),value:`HKD ${p(e.closingHKD)}`},{label:a("基金成交"),value:a("{n} 笔").replace("{n}",String(e.trades.length))},...e.mandate?[{label:a("委托成交"),value:a("{n} 笔").replace("{n}",String(l))}]:[],{label:a("资金往来"),value:a("{n} 笔").replace("{n}",String(e.cash.length))}],ctaLabel:a("查看并下载结单"),ctaHref:u,note:a("附件已加密，解压密码为您的出生日期（YYYYMMDD）。结单仅列示已完成记账的记录。"),footer:f(a)}}function F(e){return String(Math.round((Number(e)||0)*1e6)/1e6)}function Y(e,a,l){const o=e.quantity*e.price*e.fxRate,t=[{label:l("委托账户"),value:(a==null?void 0:a.no)||"—"},{label:l("证券名称"),value:`${e.name}（${e.symbol}）`},{label:l("交易方向"),value:e.side==="buy"?l("买入"):l("卖出")},{label:l("交易日"),value:e.tradeDate},{label:l("交收日"),value:e.settleDate||"—"},{label:l("数量"),value:`${$(e.quantity)} ${l("股")}`},{label:l("成交价"),value:`${e.price} ${e.currency}`},{label:l("费用"),value:`${e.fee||0} ${e.currency}`},{label:l("汇率（折 HKD）"),value:String(e.fxRate)},{label:l("成交金额（折合 HKD）"),value:`HK$ ${p(o)}`}];return{subject:`${l("成交通知单")} · ${e.symbol} ${e.tradeDate}`,title:l("您的委托账户成交通知"),intro:e.correctionOf?l("您在 {date} 的委托交易已更正成交，原成交通知作废，以本通知为准。").replace("{date}",e.tradeDate):l("您在 {date} 的委托交易已成交，明细如下。").replace("{date}",e.tradeDate),rows:t,ctaLabel:l("查看成交通知单"),ctaHref:u,note:l("正式环境将随本邮件附上受控 PDF 成交通知单。如对成交内容有疑问，请于收到后 7 天内联系客户经理。"),footer:f(l)}}const h="#3660FF",x="#18181B",v="#51525C",c="#E4E4E7";function z({title:e,intro:a,rows:l=[],ctaLabel:o,ctaHref:t="#",note:r="",footer:n=""}){const s=l.map((b,g)=>`
    <tr>
      <td style="padding:10px 0;font-size:13px;color:${v};border-bottom:${g===l.length-1?"0":`1px solid ${c}`};">${d(b.label)}</td>
      <td align="right" style="padding:10px 0;font-size:13px;color:${x};font-weight:600;border-bottom:${g===l.length-1?"0":`1px solid ${c}`};word-break:break-word;">${d(b.value)}</td>
    </tr>`).join("");return`<!doctype html>
<html lang="zh-HK"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${d(e)}</title></head>
<body style="margin:0;padding:0;background:#F4F4F5;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F4F5;padding:24px 12px;">
  <tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid ${c};border-radius:8px;">
      <tr><td style="padding:24px 28px 0;">
        <div style="font-size:18px;font-weight:800;letter-spacing:.02em;color:${h};">HighBlock</div>
        <div style="font-size:10px;letter-spacing:.08em;color:#A0A0AB;margin-top:2px;">HIGHBLOCK SECURITIES LIMITED</div>
        <div style="height:1px;background:${c};margin:18px 0 0;"></div>
      </td></tr>
      <tr><td style="padding:20px 28px 0;">
        <div style="font-size:17px;font-weight:700;color:${x};">${d(e)}</div>
        <div style="font-size:13px;line-height:1.7;color:${v};margin-top:10px;">${d(a)}</div>
      </td></tr>
      <tr><td style="padding:16px 28px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${s}</table>
      </td></tr>
      <tr><td style="padding:22px 28px 0;">
        <a href="${t}" style="display:block;background:${h};color:#ffffff;text-decoration:none;text-align:center;font-size:14px;font-weight:600;padding:12px 0;border-radius:8px;">${d(o)}</a>
      </td></tr>
      <tr><td style="padding:12px 28px 0;">
        <div style="font-size:11px;line-height:1.7;color:#8B8B93;">${d(r)}</div>
      </td></tr>
      <tr><td style="padding:20px 28px 24px;">
        <div style="height:1px;background:${c};margin-bottom:12px;"></div>
        <div style="font-size:10px;line-height:1.7;color:#8B8B93;">${d(n)}</div>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`}function d(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function I({type:e,id:a,to:l,goBack:o}){const{t}=y();let r=null;if(w.includes(e)){const n=E(e,a);n&&n.ready&&(r=k(n,t))}else if(e==="confirmation"){const n=(j||[]).find(s=>s.id===a);n&&(r=S(n,t))}else if(e==="period")r=B(H({from:a,to:l}),t);else if(e==="mandate-advice"){const n=N.find(s=>s.id===a);n&&(r=Y(n,T.find(s=>s.id===n.accountId),t))}return i.jsxs("div",{className:"page mail-preview-page",children:[i.jsx("div",{className:"subpage-sticky",children:i.jsxs("div",{className:"page-header",children:[i.jsx("button",{className:"back-btn",onClick:()=>o("#fund-statements"),"aria-label":t("返回"),children:i.jsx(D,{size:20})}),i.jsx("h1",{children:t("邮件预览")})]})}),r?i.jsxs(i.Fragment,{children:[i.jsx("p",{className:"mail-preview-subject",children:r.subject}),i.jsx("iframe",{className:"mail-preview-frame",title:t("邮件预览"),srcDoc:z(r)})]}):i.jsx("div",{className:"card",children:i.jsx("p",{className:"text-muted",children:t("单据不存在或尚未完成")})})]})}export{I as default};
