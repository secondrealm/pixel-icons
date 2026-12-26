// Render the same small icons as the gallery chrome.
export function editorUI(icon,colors){
 const tools=[
  ['pencil','Pencil','pencil','P'],['eraser','Eraser','eraser','E'],['fill','Fill','paint-bucket','F'],
  ['sample','Eyedropper','eyedropper','I'],['line','Line',null,'L'],['rectangle','Rectangle','square-outline','R'],['circle','Circle','circle-outline','C']
 ]
 const diagonal='<svg width="18" height="18" viewBox="0 0 16 16" shape-rendering="crispEdges"><path stroke="#101010" stroke-width="2" d="M2 14L14 2"/></svg>'
 const button=(id,label,glyph)=>'<button id="'+id+'" title="'+label+'" aria-label="'+label+'">'+icon(glyph,18)+'</button>'
 return `<div id="studio" hidden>
 <div class="edTitle"><button id="edBack">${icon('back')} Gallery</button><strong>${icon('pc',30)} Pixel Editor</strong><span>16 × 16</span></div>
 <div class="edName"><input aria-label="Icon name" maxlength="48" id="edName" placeholder="Untitled icon"><span id="edState" aria-live="polite"></span>
 <button id="edDuplicate">${icon('duplicate')} Duplicate</button><button id="edKeep">${icon('save')} Save</button></div>
 <div class="workbench">
 <aside class="toolbox">
 <h2>Tools</h2>
 <div class="edTools">${tools.map(([id,label,g,key])=>'<button data-tool="'+id+'" aria-pressed="false" title="'+label+' ('+key+')" aria-label="'+label+'">'+(g?icon(g,20):diagonal)+'<span>'+label+'</span><kbd>'+key+'</kbd></button>').join('')}</div>
 <div class="edTransforms">${button('edFlipX','Flip horizontally','flip-horizontal')}${button('edFlipY','Flip vertically','flip-vertical')}${button('edRotate','Rotate clockwise','rotate-right')}</div>
 <button id="edClear">${icon('empty-trash')} Clear</button>
 </aside>
 <div class="edSurface">
 <div class="edCanvasMenu">${button('edUndo','Undo','undo')}${button('edRedo','Redo','redo')}<button id="edGrid" aria-pressed="true">${icon('pixel-grid')} Grid</button>
 ${button('edLess','Zoom out','zoom-out')}<output id="edZoom">100%</output>${button('edMore','Zoom in','zoom-in')}</div>
 <div class="edDesk"><div class="edBoard"><canvas id="edCanvas" tabindex="0" width="16" height="16" aria-label="16 by 16 pixel canvas. Move with arrows, draw with Space."></canvas></div></div>
 <div class="edFoot"><span id="edToolName"></span><canvas class="checker" id="tinyPreview" width="16" height="16" aria-label="Actual size"></canvas><button id="edPan" aria-pressed="false" hidden>Pan</button><span id="edPos">16 × 16</span></div>
 </div>
 <aside class="edSidebar">
 <div class="edPalette"><h2>Palette</h2>
 <div id="edColors">${Object.values(colors).map(c=>'<button data-paint="'+c+'" title="'+c+'" aria-label="'+c+'" style="background:'+c+'"></button>').join('')}<button data-paint="" class="checker" aria-label="Transparent" title="Transparent"></button></div>
 <div class="edColor"><input type="color" id="edColor" aria-label="Custom color"><input id="edHex" aria-label="Hex color" spellcheck="false" maxlength="11"></div>
 <div id="edRecent" aria-label="Recent colors"></div></div>
 <div class="edOutput"><h2>Preview</h2><div class="edPreviews">${[16,32,64].map(n=>'<div><div class="checker"><canvas width="16" height="16" style="width:'+n+'px"></canvas></div>'+n+' px</div>').join('')}</div>
 <h2>Export</h2><label>Size<select id="edSize">${[16,24,32,48,64,128].map(n=>'<option value="'+n+'">'+n+' px</option>').join('')}</select></label>
 <div class="edActions"><button id="edSVG">${icon('download')} SVG</button><button id="edPNG">${icon('download')} PNG</button>
 <button id="edCopySVG">Copy SVG</button><button id="edCopyPNG">Copy PNG</button><button id="edCode">Copy JavaScript</button>
 <button id="edList">${icon('folder')} Save to collection</button></div><div id="edMessage" aria-live="polite"></div>
 <textarea id="edManual" readonly hidden aria-label="Copy manually"></textarea></div>
 </aside></div>
 <div class="edBottom"><span id="edOrigin"></span><button id="edDelete">${icon('trash')} Delete my copy</button></div>
 </div>`
}
