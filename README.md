# All-in-One Pro (Stage 3)
Chalane ke liye: `python -m http.server`, phir http://localhost:8000 kholein. (index.html ko seedha double-click karne se modules nahi chalte.)
GitHub Pages: saari files repo ke root mein upload karein, Settings > Pages > branch chunein.
Offline: pehli baar internet ke saath kholein. PDF libraries abhi cdnjs se aati hain aur cache ho jaati hain.
Files badalne par service-worker.js mein cache version (aio-v1) badhayein.

## Structure
index.html, offline.html, manifest.webmanifest, service-worker.js, css/app.css, js/{app,ui,store}.js, tools/scanner.html, assets/icons/

## Browser ki seemayein
Scanner ki apni recent list hai; wo abhi dashboard ki files se judi nahi hai.

## Preview support
Poora: PDF (20 pages), TXT, CSV, XML, JSON, HTML (source), images. Basic layout: DOCX, XLS, XLSX, ODS. Sirf text: PPTX, ODT, ODP, EPUB. RTF raw text. DOC aur PPT: preview nahi. Editing kisi format ki nahi.
SheetJS 0.18.5 mein known security issues hain; isliye wo alag worker mein chalta hai.

## PDF Toolkit ki seemayein
Password wali PDF edit nahi hoti. Watermark aur Text se PDF mein sirf English/Latin akshar. Compress pages ko photo bana deta hai. Merge/extract mein bookmarks aur forms kho sakte hain. Kuch phones par Print pehle PDF download karta hai.
