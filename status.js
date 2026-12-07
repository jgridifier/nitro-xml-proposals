// Progressive enhancement: refresh status badges from the live GitHub issue (labels + 👍/👎).
// Only upgrades the audited badge (e.g. New -> Approved after a fresh 👍); never downgrades Shipped/Building.
(function(){
  var REPO="jgridifier/nitro-xml";
  document.querySelectorAll("[data-status-for]").forEach(function(el){
    var n=el.getAttribute("data-status-for"); if(!n) return;
    fetch("https://api.github.com/repos/"+REPO+"/issues/"+n,{headers:{Accept:"application/vnd.github+json"}})
      .then(function(r){return r.ok?r.json():null}).then(function(i){
        if(!i) return;
        var L=(i.labels||[]).map(function(l){return l.name}), up=(i.reactions||{})["+1"]||0, dn=(i.reactions||{})["-1"]||0, s=null;
        if(i.state==="closed"&&i.state_reason==="completed") s="Shipped";
        else if(i.state==="closed"||L.indexOf("declined")>=0||(dn>0&&up===0)) s="Declined";
        else if(L.indexOf("building")>=0) s="Building";
        else if(L.indexOf("approved")>=0||up>0) s="Approved";
        var RANK={New:0,Approved:1,Building:2,Shipped:3}, cur=el.textContent.trim();
        if(s&&s!=="Declined"&&(RANK[s]||0)<=(RANK[cur]||0)) s=null; if(cur==="Declined"&&s!=="Shipped") s=null;
        if(s){el.textContent=s; el.className="badge s-"+s.toLowerCase();}
      }).catch(function(){});
  });
})();
