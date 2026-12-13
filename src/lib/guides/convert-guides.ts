import type { Article } from "@/lib/articles";

const heroDims = {
  desktopWidth: 1536,
  desktopHeight: 768,
  mobileWidth: 768,
  mobileHeight: 576,
};

/** Guides for the conversion tools (PDF ↔ images, PDF ↔ Word, OCR). */
export const convertGuides: Article[] = [
  {
    slug: "how-to-convert-pdf-to-jpg",
    title: "How to Convert PDF Pages to JPG Images",
    metaTitle: "How to Convert PDF to JPG (Free, In Your Browser) | MyPDF4U",
    description:
      "Turn any PDF page into a JPG image you can drop into a slide, a chat or a web page — with the right resolution and no software to install.",
    date: "2026-09-05",
    readTime: "6 min read",
    toolSlug: "pdf-to-jpg",
    toolName: "PDF to JPG Converter",
    hero: {
      desktop: "/blog/pdf-to-jpg-workflow-desktop.jpg",
      mobile: "/blog/pdf-to-jpg-workflow-mobile.jpg",
      alt: "A PDF document being converted into a stack of JPG page images",
      caption: "Each PDF page is rendered as its own JPG image.",
      ...heroDims,
    },
    intro: [
      "Turn all types of documents like receipts, photos, and bills into high-quality PDFs on iPhone, Android, or Computer using PDF to JPG.",
      "When you want to convert or manage your digital files without losing quality, just use our [PDF to JPG](/pdf-to-jpg) tool and get your PDF in seconds, free of cost, on any device (iPhone, Android, Mac, Windows, or Linux) with zero compression loss.",
      "This guide covers all steps for using PDF to JPG, including advanced features: after uploading, you can preview files, change individual page names, drag to reorder or reverse the order, rotate individual pages, and automatically add sequential page numbers."
    ],
    blocks: [
      {
        "type": "cta",
        "toolSlug": "pdf-to-jpg",
        "toolName": "PDF to JPG Converter",
        "text": "Add your files, set individual page numbers, delete specific pages if needed, apply automatic sequential page numbers, and sort 1–9 or 9–1 — 200% free, no sign-ups, and no watermarks."
      },
      {
        "type": "h2",
        "text": "The quickest way to use PDF to JPG free and without login"
      },
      {
        "type": "p",
        "text": "Process single or multiple files in seconds — just drag or upload your files and click Convert. That's it."
      },
      {
        "type": "h2",
        "text": "How to use PDF to JPG on iPhone, Android, Windows, and Mac"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [PDF to JPG](/pdf-to-jpg) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h2",
        "text": "Frequently asked questions"
      },
      {
        "type": "h3",
        "text": "How do I use PDF to JPG on iPhone or Android?"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [PDF to JPG](/pdf-to-jpg) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h3",
        "text": "Does PDF to JPG reduce quality?"
      },
      {
        "type": "p",
        "text": "No, it does not reduce any quality."
      },
      {
        "type": "h3",
        "text": "Is the MyPDF4U PDF to JPG tool free?"
      },
      {
        "type": "p",
        "text": "MyPDF4U is 100% free, with no watermarks and no limits."
      },
      {
        "type": "h3",
        "text": "Do I need to install any software?"
      },
      {
        "type": "p",
        "text": "No software or extension is needed — just use it free on any device."
      }
    ],
    faqs: [
      {
        q: "How do I convert a PDF to JPG for free?",
        a: "Just open the [PDF to JPG tool](/pdf-to-jpg), upload your file, choose a quality level, and click Convert. There's no account required and it's completely free.",
      },
      {
        q: "What happens if I upload a multi-page PDF?",
        a: "You will get one JPG image per page, all neatly bundled into a single ZIP file so you only have to make one download.",
      },
      {
        q: "Can I convert just one specific page?",
        a: "Yes! Extract that page with the [Split PDF](/split-pdf) tool first, and then run that resulting one-page PDF through the JPG converter.",
      },
      {
        q: "Will the text in the JPG still be selectable?",
        a: "No. JPG is an image format, so the page essentially becomes a photograph. If you need editable text, use [PDF to Word](/pdf-to-word) instead.",
      },
      {
        q: "Is my PDF uploaded to a server?",
        a: "No. The pages are rendered locally inside your browser tab, so your original file never leaves your device.",
      },
    ],
    related: ["how-to-convert-pdf-to-png", "how-to-convert-jpg-to-pdf", "how-to-split-pdf-pages"],
  },
  {
    slug: "how-to-convert-pdf-to-png",
    title: "How to Convert PDF to PNG Without Losing Sharpness",
    metaTitle: "How to Convert PDF to PNG (Lossless Page Images) | MyPDF4U",
    description:
      "Export PDF pages as lossless PNG images that keep diagrams, charts and small text perfectly crisp — free, and without uploading your file.",
    date: "2026-09-05",
    readTime: "5 min read",
    toolSlug: "pdf-to-png",
    toolName: "PDF to PNG Converter",
    hero: {
      desktop: "/blog/pdf-to-png-workflow-desktop.jpg",
      mobile: "/blog/pdf-to-png-workflow-mobile.jpg",
      alt: "A PDF page being exported as a lossless PNG image",
      caption: "PNG output keeps lines and small text perfectly sharp.",
      ...heroDims,
    },
    intro: [
      "Turn all types of documents like receipts, photos, and bills into high-quality PDFs on iPhone, Android, or Computer using PDF to PNG.",
      "When you want to convert or manage your digital files without losing quality, just use our [PDF to PNG](/pdf-to-png) tool and get your PDF in seconds, free of cost, on any device (iPhone, Android, Mac, Windows, or Linux) with zero compression loss.",
      "This guide covers all steps for using PDF to PNG, including advanced features: after uploading, you can preview files, change individual page names, drag to reorder or reverse the order, rotate individual pages, and automatically add sequential page numbers."
    ],
    blocks: [
      {
        "type": "cta",
        "toolSlug": "pdf-to-png",
        "toolName": "PDF to PNG Converter",
        "text": "Add your files, set individual page numbers, delete specific pages if needed, apply automatic sequential page numbers, and sort 1–9 or 9–1 — 200% free, no sign-ups, and no watermarks."
      },
      {
        "type": "h2",
        "text": "The quickest way to use PDF to PNG free and without login"
      },
      {
        "type": "p",
        "text": "Process single or multiple files in seconds — just drag or upload your files and click Convert. That's it."
      },
      {
        "type": "h2",
        "text": "How to use PDF to PNG on iPhone, Android, Windows, and Mac"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [PDF to PNG](/pdf-to-png) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h2",
        "text": "Frequently asked questions"
      },
      {
        "type": "h3",
        "text": "How do I use PDF to PNG on iPhone or Android?"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [PDF to PNG](/pdf-to-png) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h3",
        "text": "Does PDF to PNG reduce quality?"
      },
      {
        "type": "p",
        "text": "No, it does not reduce any quality."
      },
      {
        "type": "h3",
        "text": "Is the MyPDF4U PDF to PNG tool free?"
      },
      {
        "type": "p",
        "text": "MyPDF4U is 100% free, with no watermarks and no limits."
      },
      {
        "type": "h3",
        "text": "Do I need to install any software?"
      },
      {
        "type": "p",
        "text": "No software or extension is needed — just use it free on any device."
      }
    ],
    faqs: [
      {
        q: "Is PNG better than JPG for PDF pages?",
        a: "For text, tables, and diagrams, yes — PNG is lossless, so edges stay crisp. For photographic pages, JPG provides much smaller files at a similar visual quality.",
      },
      {
        q: "Why is my PNG file so large?",
        a: "Lossless compression keeps every single pixel. Lower the quality setting, or use JPG if file size matters more to you than absolute sharpness.",
      },
      {
        q: "Does the PNG keep transparency?",
        a: "No. Pages are rendered on a crisp white background so they exactly match how the document would print.",
      },
      {
        q: "How do I turn PNG images back into a PDF?",
        a: "Use our free [PNG to PDF tool](/png-to-pdf) — it places one image per page and lets you visually set the order.",
      },
    ],
    related: ["how-to-convert-pdf-to-jpg", "how-to-convert-png-to-pdf", "how-to-split-pdf-pages"],
  },
  {
    slug: "how-to-convert-images-to-pdf",
    title: "How to Convert Images to PDF in One Document",
    metaTitle: "How to Convert Images to PDF (JPG & PNG, Free) | MyPDF4U",
    description:
      "Combine photos, screenshots and scans of mixed formats into one ordered PDF. A short guide to page order, orientation and file size.",
    date: "2026-09-05",
    readTime: "5 min read",
    toolSlug: "image-to-pdf",
    toolName: "Image to PDF Converter",
    hero: {
      desktop: "/blog/image-to-pdf-workflow-desktop.jpg",
      mobile: "/blog/image-to-pdf-workflow-mobile.jpg",
      alt: "Several image thumbnails being combined into one multi-page PDF document",
      caption: "Mixed JPG and PNG images become ordered pages in one PDF.",
      ...heroDims,
    },
    intro: [
      "Turn all types of documents like receipts, photos, and bills into high-quality PDFs on iPhone, Android, or Computer using Image to PDF.",
      "When you want to convert or manage your digital files without losing quality, just use our [Image to PDF](/image-to-pdf) tool and get your PDF in seconds, free of cost, on any device (iPhone, Android, Mac, Windows, or Linux) with zero compression loss.",
      "This guide covers all steps for using Image to PDF, including advanced features: after uploading, you can preview files, change individual page names, drag to reorder or reverse the order, rotate individual pages, and automatically add sequential page numbers."
    ],
    blocks: [
      {
        "type": "cta",
        "toolSlug": "image-to-pdf",
        "toolName": "Image to PDF Converter",
        "text": "Add your files, set individual page numbers, delete specific pages if needed, apply automatic sequential page numbers, and sort 1–9 or 9–1 — 200% free, no sign-ups, and no watermarks."
      },
      {
        "type": "h2",
        "text": "The quickest way to use Image to PDF free and without login"
      },
      {
        "type": "p",
        "text": "Process single or multiple files in seconds — just drag or upload your files and click Convert. That's it."
      },
      {
        "type": "h2",
        "text": "How to use Image to PDF on iPhone, Android, Windows, and Mac"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Image to PDF](/image-to-pdf) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h2",
        "text": "Frequently asked questions"
      },
      {
        "type": "h3",
        "text": "How do I use Image to PDF on iPhone or Android?"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Image to PDF](/image-to-pdf) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h3",
        "text": "Does Image to PDF reduce quality?"
      },
      {
        "type": "p",
        "text": "No, it does not reduce any quality."
      },
      {
        "type": "h3",
        "text": "Is the MyPDF4U Image to PDF tool free?"
      },
      {
        "type": "p",
        "text": "MyPDF4U is 100% free, with no watermarks and no limits."
      },
      {
        "type": "h3",
        "text": "Do I need to install any software?"
      },
      {
        "type": "p",
        "text": "No software or extension is needed — just use it free on any device."
      }
    ],
    faqs: [
      {
        q: "Can I mix JPG and PNG images in the same PDF?",
        a: "Yes. Just add both formats in one batch and each image will become a perfectly sized page in the same document.",
      },
      {
        q: "How do I change the page order?",
        a: "Simply drag the thumbnails around in the grid before clicking convert. The final PDF will follow the exact order you see on your screen.",
      },
      {
        q: "Is there a limit on the number of images?",
        a: "There is no fixed limit. Very large batches might just take a bit longer, because all the heavy lifting happens locally on your own device.",
      },
      {
        q: "My PDF is too big to email. What now?",
        a: "Run your finished PDF through the [Compress PDF](/compress-pdf) tool and choose a stronger compression level.",
      },
      {
        q: "Can I convert HEIC photos from my iPhone?",
        a: "Not yet. You'll need to export or share them as JPGs first, and then convert those files.",
      },
    ],
    related: [
      "how-to-convert-jpg-to-pdf",
      "how-to-convert-png-to-pdf",
      "how-to-compress-pdf-for-email",
    ],
  },
  {
    slug: "how-to-convert-pdf-to-word",
    title: "How to Convert a PDF into an Editable Word Document",
    metaTitle: "How to Convert PDF to Word (Editable .docx, Free) | MyPDF4U",
    description:
      "Get the text out of a PDF and into an editable .docx you can rewrite — plus an honest look at what layout survives the conversion and what does not.",
    date: "2026-09-05",
    readTime: "6 min read",
    toolSlug: "pdf-to-word",
    toolName: "PDF to Word Converter",
    hero: {
      desktop: "/blog/pdf-to-word-workflow-desktop.jpg",
      mobile: "/blog/pdf-to-word-workflow-mobile.jpg",
      alt: "A PDF document turning into an editable word processor document",
      caption: "The PDF's text layer becomes editable paragraphs in a .docx file.",
      ...heroDims,
    },
    intro: [
      "Turn all types of documents like receipts, photos, and bills into high-quality PDFs on iPhone, Android, or Computer using PDF to Word.",
      "When you want to convert or manage your digital files without losing quality, just use our [PDF to Word](/pdf-to-word) tool and get your PDF in seconds, free of cost, on any device (iPhone, Android, Mac, Windows, or Linux) with zero compression loss.",
      "This guide covers all steps for using PDF to Word, including advanced features: after uploading, you can preview files, change individual page names, drag to reorder or reverse the order, rotate individual pages, and automatically add sequential page numbers."
    ],
    blocks: [
      {
        "type": "cta",
        "toolSlug": "pdf-to-word",
        "toolName": "PDF to Word Converter",
        "text": "Add your files, set individual page numbers, delete specific pages if needed, apply automatic sequential page numbers, and sort 1–9 or 9–1 — 200% free, no sign-ups, and no watermarks."
      },
      {
        "type": "h2",
        "text": "The quickest way to use PDF to Word free and without login"
      },
      {
        "type": "p",
        "text": "Process single or multiple files in seconds — just drag or upload your files and click Convert. That's it."
      },
      {
        "type": "h2",
        "text": "How to use PDF to Word on iPhone, Android, Windows, and Mac"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [PDF to Word](/pdf-to-word) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h2",
        "text": "Frequently asked questions"
      },
      {
        "type": "h3",
        "text": "How do I use PDF to Word on iPhone or Android?"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [PDF to Word](/pdf-to-word) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h3",
        "text": "Does PDF to Word reduce quality?"
      },
      {
        "type": "p",
        "text": "No, it does not reduce any quality."
      },
      {
        "type": "h3",
        "text": "Is the MyPDF4U PDF to Word tool free?"
      },
      {
        "type": "p",
        "text": "MyPDF4U is 100% free, with no watermarks and no limits."
      },
      {
        "type": "h3",
        "text": "Do I need to install any software?"
      },
      {
        "type": "p",
        "text": "No software or extension is needed — just use it free on any device."
      }
    ],
    faqs: [
      {
        q: "Is the original layout preserved?",
        a: "The text, paragraphs, and general reading order are preserved. However, complex columns, tables, and images are simplified into plain paragraphs, so you should treat the result as an editable draft.",
      },
      {
        q: "Why is my converted document totally empty?",
        a: "Your PDF is probably just a scan with no readable text layer. Run [OCR PDF](/ocr-pdf) on it first, then convert the resulting searchable PDF.",
      },
      {
        q: "Which apps can open the result?",
        a: "It is a standard .docx file, so Microsoft Word, Apple Pages, LibreOffice, and Google Docs can all open it perfectly.",
      },
      {
        q: "Is my PDF uploaded anywhere during this?",
        a: "No. The text is extracted securely inside your browser tab and the .docx file is built directly on your device.",
      },
      {
        q: "Can I convert a password-protected PDF?",
        a: "You'll need to remove the password first with the [Unlock PDF](/unlock-pdf) tool, and then convert that unlocked copy.",
      },
    ],
    related: ["how-to-convert-word-to-pdf", "how-to-ocr-scanned-pdf", "how-to-split-pdf-pages"],
  },
  {
    slug: "how-to-convert-word-to-pdf",
    title: "How to Convert a Word Document to PDF",
    metaTitle: "How to Convert Word to PDF Online (Free, No Upload) | MyPDF4U",
    description:
      "Turn a .docx letter, CV or report into a PDF that looks the same everywhere. What the conversion keeps, what it simplifies, and when to use it.",
    date: "2026-09-05",
    readTime: "5 min read",
    toolSlug: "word-to-pdf",
    toolName: "Word to PDF Converter",
    hero: {
      desktop: "/blog/word-to-pdf-workflow-desktop.jpg",
      mobile: "/blog/word-to-pdf-workflow-mobile.jpg",
      alt: "An editable Word document being converted into a finished PDF file",
      caption: "A .docx becomes a fixed-layout PDF on clean A4 pages.",
      ...heroDims,
    },
    intro: [
      "Turn all types of documents like receipts, photos, and bills into high-quality PDFs on iPhone, Android, or Computer using Word to PDF.",
      "When you want to convert or manage your digital files without losing quality, just use our [Word to PDF](/word-to-pdf) tool and get your PDF in seconds, free of cost, on any device (iPhone, Android, Mac, Windows, or Linux) with zero compression loss.",
      "This guide covers all steps for using Word to PDF, including advanced features: after uploading, you can preview files, change individual page names, drag to reorder or reverse the order, rotate individual pages, and automatically add sequential page numbers."
    ],
    blocks: [
      {
        "type": "cta",
        "toolSlug": "word-to-pdf",
        "toolName": "Word to PDF Converter",
        "text": "Add your files, set individual page numbers, delete specific pages if needed, apply automatic sequential page numbers, and sort 1–9 or 9–1 — 200% free, no sign-ups, and no watermarks."
      },
      {
        "type": "h2",
        "text": "The quickest way to use Word to PDF free and without login"
      },
      {
        "type": "p",
        "text": "Process single or multiple files in seconds — just drag or upload your files and click Convert. That's it."
      },
      {
        "type": "h2",
        "text": "How to use Word to PDF on iPhone, Android, Windows, and Mac"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Word to PDF](/word-to-pdf) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h2",
        "text": "Frequently asked questions"
      },
      {
        "type": "h3",
        "text": "How do I use Word to PDF on iPhone or Android?"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Word to PDF](/word-to-pdf) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h3",
        "text": "Does Word to PDF reduce quality?"
      },
      {
        "type": "p",
        "text": "No, it does not reduce any quality."
      },
      {
        "type": "h3",
        "text": "Is the MyPDF4U Word to PDF tool free?"
      },
      {
        "type": "p",
        "text": "MyPDF4U is 100% free, with no watermarks and no limits."
      },
      {
        "type": "h3",
        "text": "Do I need to install any software?"
      },
      {
        "type": "p",
        "text": "No software or extension is needed — just use it free on any device."
      }
    ],
    faqs: [
      {
        q: "Are my images and tables kept intact?",
        a: "Your text and paragraph order are kept perfectly intact, but images, complex tables, and custom fonts are simplified. You should use this tool for text documents like letters, notes, and CV drafts.",
      },
      {
        q: "Can I convert an old .doc file?",
        a: "You'll need to save it as a .docx file in Word or LibreOffice first — the legacy binary .doc format is not supported.",
      },
      {
        q: "Is my document uploaded to a server?",
        a: "No. Your .docx file is read and completely rendered locally inside your browser tab.",
      },
      {
        q: "What page size does the final PDF use?",
        a: "The text is automatically laid out on clean A4 pages with standard margins and comfortable line spacing.",
      },
      {
        q: "How do I add a scanned certificate to my PDF?",
        a: "Just convert the scan or photo with the [Image to PDF](/image-to-pdf) tool first, then combine both files using [Merge PDF](/merge-pdf).",
      },
    ],
    related: [
      "how-to-convert-pdf-to-word",
      "how-to-merge-pdf-files",
      "how-to-compress-pdf-for-email",
    ],
  },
  {
    slug: "how-to-ocr-scanned-pdf",
    title: "How to Make a Scanned PDF Searchable with OCR",
    metaTitle: "How to OCR a Scanned PDF (Searchable Text, Free) | MyPDF4U",
    description:
      "Turn a scan or photographed document into a PDF you can search and copy from. How OCR works, how to feed it good input, and what to expect.",
    date: "2026-09-05",
    readTime: "7 min read",
    toolSlug: "ocr-pdf",
    toolName: "OCR PDF",
    hero: {
      desktop: "/blog/ocr-pdf-workflow-desktop.jpg",
      mobile: "/blog/ocr-pdf-workflow-mobile.jpg",
      alt: "A scanned page being recognised and turned into searchable text",
      caption: "OCR adds a text layer, so the scan becomes searchable.",
      ...heroDims,
    },
    intro: [
      "Turn all types of documents like receipts, photos, and bills into high-quality PDFs on iPhone, Android, or Computer using OCR PDF.",
      "When you want to convert or manage your digital files without losing quality, just use our [OCR PDF](/ocr-pdf) tool and get your PDF in seconds, free of cost, on any device (iPhone, Android, Mac, Windows, or Linux) with zero compression loss.",
      "This guide covers all steps for using OCR PDF, including advanced features: after uploading, you can preview files, change individual page names, drag to reorder or reverse the order, rotate individual pages, and automatically add sequential page numbers."
    ],
    blocks: [
      {
        "type": "cta",
        "toolSlug": "ocr-pdf",
        "toolName": "OCR PDF",
        "text": "Add your files, set individual page numbers, delete specific pages if needed, apply automatic sequential page numbers, and sort 1–9 or 9–1 — 200% free, no sign-ups, and no watermarks."
      },
      {
        "type": "h2",
        "text": "The quickest way to use OCR PDF free and without login"
      },
      {
        "type": "p",
        "text": "Process single or multiple files in seconds — just drag or upload your files and click Convert. That's it."
      },
      {
        "type": "h2",
        "text": "How to use OCR PDF on iPhone, Android, Windows, and Mac"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [OCR PDF](/ocr-pdf) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h2",
        "text": "Frequently asked questions"
      },
      {
        "type": "h3",
        "text": "How do I use OCR PDF on iPhone or Android?"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [OCR PDF](/ocr-pdf) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h3",
        "text": "Does OCR PDF reduce quality?"
      },
      {
        "type": "p",
        "text": "No, it does not reduce any quality."
      },
      {
        "type": "h3",
        "text": "Is the MyPDF4U OCR PDF tool free?"
      },
      {
        "type": "p",
        "text": "MyPDF4U is 100% free, with no watermarks and no limits."
      },
      {
        "type": "h3",
        "text": "Do I need to install any software?"
      },
      {
        "type": "p",
        "text": "No software or extension is needed — just use it free on any device."
      }
    ],
    faqs: [
      {
        q: "What exactly is OCR in a PDF?",
        a: "Optical Character Recognition (OCR) visually reads the words in a flat page image and adds them to the PDF as an invisible text layer, making the entire document searchable and copyable.",
      },
      {
        q: "Which languages are currently supported?",
        a: "English, Spanish, French, German, Portuguese, Italian, and Dutch are fully supported. The matching language data downloads automatically the first time you run OCR in your browser.",
      },
      {
        q: "Why does OCR take so much longer than other tools?",
        a: "Every single page has to be individually rendered and visually analyzed by the AI engine rather than simply being copied over. All of that heavy computational work happens securely right on your own device.",
      },
      {
        q: "Will my document look any different afterwards?",
        a: "No. The visible page image remains completely unchanged; the recognized text simply sits invisibly behind it so it can be searched and selected by your mouse.",
      },
      {
        q: "Can OCR read my handwriting?",
        a: "Not very reliably. The engine is specifically trained and designed for standard printed text; cursive handwriting and highly decorative fonts will produce significantly more errors.",
      },
    ],
    related: ["how-to-convert-pdf-to-word", "how-to-rotate-pdf-pages", "how-to-split-pdf-pages"],
  },
];
