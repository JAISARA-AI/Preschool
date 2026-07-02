# Assets

Drop real photos into this folder to replace the stylish gradient placeholders in `index.html`. Each placeholder in the markup has an HTML comment directly beneath it showing the exact `<img>` tag to paste in.

## Expected files

| File | Used for | Suggested size |
|---|---|---|
| `favicon.png` | Browser tab icon / apple touch icon | 512×512px |
| `og-image.jpg` | Social share preview (Open Graph / Twitter) | 1200×630px |
| `gallery/school-building.jpg` | Hero image + Gallery | 800×800px |
| `gallery/classroom.jpg` | About section + Gallery | 800×600px |
| `gallery/library.jpg` | Gallery | 800×600px |
| `gallery/science-lab.jpg` | Gallery | 800×600px |
| `gallery/computer-lab.jpg` | Gallery | 800×600px |
| `gallery/sports-ground.jpg` | Gallery | 800×600px |
| `gallery/art-room.jpg` | Gallery | 800×600px |
| `gallery/playground.jpg` | Gallery | 800×600px |

## How to swap a placeholder

Each placeholder looks like this in `index.html`:

```html
<div class="img-placeholder" role="img" aria-label="Photo placeholder: Library">
  <svg class="ph-icon" aria-hidden="true"><use href="#icon-book"></use></svg>
  <span class="ph-label">Library</span>
</div>
<!-- <img src="assets/gallery/library.jpg" alt="Children's library corner with picture books" loading="lazy" width="400" height="300"> -->
```

Delete the `<div class="img-placeholder">…</div>` block and uncomment the `<img>` tag beneath it, updating the `alt` text if needed.
