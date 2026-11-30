# The `.dc.html` export format (reference)

Observed in `design/pages/*.dc.html`, `design/components/*.dc.html`, `design/notes/*.dc.html`.

```html
<!doctype html><html lang="en"><head>
  <title>Liberté Globale — Home</title>
  <script src="./_runtime/react.js"></script>      <!-- editor runtime, NOT part of the design; not in export -->
</head><body>
<x-dc>                                             <!-- root of the designed artboard -->
  <helmet>                                         <!-- head content: Google Fonts Inter + small global <style> -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>body{margin:0;background:#f5f5f7} a{color:#0066cc}a:hover{color:#004c99}</style>
  </helmet>
  <div style="…">                                  <!-- every element carries inline styles -->
    <dc-import name="Nav" active="home" hint-size="100%,64px"></dc-import>   <!-- include components/Nav.dc.html with props -->
    <sc-for list="{{stats}}" as="s" hint-placeholder-count="3">              <!-- loop over renderVals().stats -->
      <p>{{s.big}}</p><p>{{s.text}}</p>                                       <!-- mustache bindings -->
    </sc-for>
    <sc-if value="{{it.done}}" hint-placeholder-val="{{ false }}"> … </sc-if> <!-- conditional -->
    <a href="Join.dc.html">Join the Village</a>                               <!-- cross-page link -->
    <a href="{{it.href}}" style="{{it.style}}">{{it.label}}</a>               <!-- bound attributes, incl. whole style strings -->
  </div>
</x-dc>
<script type="text/x-dc" data-dc-script
        data-props='{"active":{"editor":null,"default":"home"},"$preview":{"width":1440,"height":64}}'>
class Component extends DCLogic {
  renderVals() {
    const active = this.props.active ?? 'home';   // props declared in data-props (with defaults)
    return { items: [...], stats: [...] };          // ALL template data lives here
  }
}
</script></body></html>
```

Key points
- `hint-*` attributes (`hint-size`, `hint-placeholder-count`, `hint-placeholder-val`) are editor hints only — ignore.
- `data-props.$preview` = artboard size (width 1440 for pages); other keys = component props + defaults.
- `renderVals()` may build arrays from tuples (`[id,label,href]` → objects) and attach computed style
  strings (`statusStyle`, `badgeStyle`, `style`). Extract the data; convert style logic to variants.
- `canvas.json` lists artboards and positions (useful for page order); `_runtime/` is not part of the design.
- Fonts: system stack `-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', system-ui, sans-serif`.
