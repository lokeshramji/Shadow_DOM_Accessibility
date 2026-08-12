export function findByAccessibility(root,predicate){
  const results=[];
  function walk(node,path){
    if(node.nodeType!==Node.ELEMENT_NODE)return;
    const el=node, semantic={
      role:el.getAttribute("role"), ariaLabel:el.getAttribute("aria-label"),
      ariaLive:el.getAttribute("aria-live"), tag:el.tagName.toLowerCase()
    };
    if(predicate(semantic,el))results.push({element:el,path:[...path,semantic]});
    if(el.shadowRoot) for(const child of el.shadowRoot.children)
      walk(child,[...path,{shadowHost:el.tagName.toLowerCase()}]);
    for(const child of el.children) walk(child,path);
  }
  walk(root,[]); return results;
}
