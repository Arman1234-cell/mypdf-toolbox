import type { Article } from "@/lib/articles";

const heroDims = {
  desktopWidth: 1536,
  desktopHeight: 768,
  mobileWidth: 768,
  mobileHeight: 576,
};

/** Guides for the page-level editing, organising and security tools. */
export const organizeGuides: Article[] = [
  {
    slug: "how-to-split-pdf-pages",
    title: "How to Split a PDF and Extract the Pages You Need",
    metaTitle: "How to Split a PDF Online (Extract Pages Free) | MyPDF4U",
    description:
      "Pull single pages or ranges like 1-3, 7 out of a PDF, or break a document into separate files. Page-range syntax explained with practical examples.",
    date: "2026-09-05",
    readTime: "6 min read",
    toolSlug: "split-pdf",
    toolName: "Split PDF",
    hero: {
      desktop: "/blog/split-pdf-workflow-desktop.jpg",
      mobile: "/blog/split-pdf-workflow-mobile.jpg",
      alt: "One PDF document being split into several smaller PDF files",
      caption: "One document in, the pages you asked for out.",
      ...heroDims,
    },
    intro: [
      "Turn all types of documents like receipts, photos, and bills into high-quality PDFs on iPhone, Android, or Computer using Split PDF.",
      "When you want to convert or manage your digital files without losing quality, just use our [Split PDF](/split-pdf) tool and get your PDF in seconds, free of cost, on any device (iPhone, Android, Mac, Windows, or Linux) with zero compression loss.",
      "This guide covers all steps for using Split PDF, including advanced features: after uploading, you can preview files, change individual page names, drag to reorder or reverse the order, rotate individual pages, and automatically add sequential page numbers."
    ],
    blocks: [
      {
        "type": "cta",
        "toolSlug": "split-pdf",
        "toolName": "Split PDF",
        "text": "Add your files, set individual page numbers, delete specific pages if needed, apply automatic sequential page numbers, and sort 1–9 or 9–1 — 200% free, no sign-ups, and no watermarks."
      },
      {
        "type": "h2",
        "text": "The quickest way to use Split PDF free and without login"
      },
      {
        "type": "p",
        "text": "Process single or multiple files in seconds — just drag or upload your files and click Convert. That's it."
      },
      {
        "type": "h2",
        "text": "How to use Split PDF on iPhone, Android, Windows, and Mac"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Split PDF](/split-pdf) box.",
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
        "text": "How do I use Split PDF on iPhone or Android?"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Split PDF](/split-pdf) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h3",
        "text": "Does Split PDF reduce quality?"
      },
      {
        "type": "p",
        "text": "No, it does not reduce any quality."
      },
      {
        "type": "h3",
        "text": "Is the MyPDF4U Split PDF tool free?"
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
        q: "How do I extract a single page from a PDF?",
        a: "Type its page number in the page ranges field — for example 4 — and click Split PDF. You get a one-page document.",
      },
      {
        q: "Why did I receive a ZIP file?",
        a: "When a split produces more than one PDF, the files are bundled into one ZIP so it stays a single download.",
      },
      {
        q: "Does splitting reduce quality?",
        a: "No. Pages are copied into the new documents as they are, with no re-compression.",
      },
      {
        q: "Can I split a password-protected PDF?",
        a: "Not directly. Remove the password with the Unlock PDF tool first, then split the unlocked copy.",
      },
      {
        q: "How do I split every page into its own file?",
        a: "Leave the page ranges field empty. Each page is saved as a separate PDF inside the ZIP.",
      },
    ],
    related: ["how-to-merge-pdf-files", "how-to-organize-pdf-pages", "how-to-convert-pdf-to-jpg"],
  },
  {
    slug: "how-to-rotate-pdf-pages",
    title: "How to Rotate PDF Pages and Save the Change",
    metaTitle: "How to Rotate PDF Pages Online and Save It | MyPDF4U",
    description:
      "Fix sideways or upside-down scans permanently — rotate every page or only the ones that are wrong, and download a file that opens the right way up.",
    date: "2026-09-05",
    readTime: "5 min read",
    toolSlug: "rotate-pdf",
    toolName: "Rotate PDF",
    hero: {
      desktop: "/blog/rotate-pdf-workflow-desktop.jpg",
      mobile: "/blog/rotate-pdf-workflow-mobile.jpg",
      alt: "A sideways PDF page being rotated upright and saved",
      caption: "Rotation is written into the file, not just the viewer.",
      ...heroDims,
    },
    intro: [
      "Turn all types of documents like receipts, photos, and bills into high-quality PDFs on iPhone, Android, or Computer using Rotate PDF.",
      "When you want to convert or manage your digital files without losing quality, just use our [Rotate PDF](/rotate-pdf) tool and get your PDF in seconds, free of cost, on any device (iPhone, Android, Mac, Windows, or Linux) with zero compression loss.",
      "This guide covers all steps for using Rotate PDF, including advanced features: after uploading, you can preview files, change individual page names, drag to reorder or reverse the order, rotate individual pages, and automatically add sequential page numbers."
    ],
    blocks: [
      {
        "type": "cta",
        "toolSlug": "rotate-pdf",
        "toolName": "Rotate PDF",
        "text": "Add your files, set individual page numbers, delete specific pages if needed, apply automatic sequential page numbers, and sort 1–9 or 9–1 — 200% free, no sign-ups, and no watermarks."
      },
      {
        "type": "h2",
        "text": "The quickest way to use Rotate PDF free and without login"
      },
      {
        "type": "p",
        "text": "Process single or multiple files in seconds — just drag or upload your files and click Convert. That's it."
      },
      {
        "type": "h2",
        "text": "How to use Rotate PDF on iPhone, Android, Windows, and Mac"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Rotate PDF](/rotate-pdf) box.",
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
        "text": "How do I use Rotate PDF on iPhone or Android?"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Rotate PDF](/rotate-pdf) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h3",
        "text": "Does Rotate PDF reduce quality?"
      },
      {
        "type": "p",
        "text": "No, it does not reduce any quality."
      },
      {
        "type": "h3",
        "text": "Is the MyPDF4U Rotate PDF tool free?"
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
        q: "How do I rotate a PDF and save it permanently?",
        a: "Use the Rotate PDF tool, choose an angle and download the result — the rotation is written into the document rather than into your reader's view.",
      },
      {
        q: "Can I rotate only one page?",
        a: "Yes. Type its number in the pages field, for example 3, or a mix such as 1, 4-6.",
      },
      {
        q: "Does rotating reduce quality?",
        a: "No. The page content is untouched; only its orientation flag changes.",
      },
      {
        q: "Will other apps see the rotation?",
        a: "Yes, because it is stored in the PDF itself, so readers and printers both honour it.",
      },
      {
        q: "How do I rotate different pages by different amounts?",
        a: "Run the tool once per angle, listing the relevant pages each time.",
      },
    ],
    related: [
      "rotate-pdf-and-save-it-that-way",
      "how-to-organize-pdf-pages",
      "how-to-split-pdf-pages",
      "how-to-ocr-scanned-pdf",
    ],
  },
  {
    slug: "rotate-pdf-and-save-it-that-way",
    title: "Rotate PDF and Save It That Way: How to Permanently Rotate & Save Online Free",
    metaTitle: "Rotate PDF and Save It That Way Permanently | Free & Online",
    description:
      "Learn how to rotate PDF and save it that way permanently online for free. Fix sideways or upside-down scans in Chrome, Firefox, VS Code, and mobile without Adobe Acrobat.",
    date: "2026-10-14",
    readTime: "6 min read",
    toolSlug: "rotate-pdf",
    toolName: "Rotate PDF",
    hero: {
      desktop: "/blog/rotate-pdf-workflow-desktop.jpg",
      mobile: "/blog/rotate-pdf-workflow-mobile.jpg",
      alt: "Rotate PDF and save it that way permanently online free without losing quality",
      caption: "Write permanent rotation flags directly into your PDF document.",
      ...heroDims,
    },
    intro: [
      "Turn all types of documents like receipts, photos, and bills into high-quality PDFs on iPhone, Android, or Computer using Rotate PDF.",
      "When you want to convert or manage your digital files without losing quality, just use our [Rotate PDF](/rotate-pdf) tool and get your PDF in seconds, free of cost, on any device (iPhone, Android, Mac, Windows, or Linux) with zero compression loss.",
      "This guide covers all steps for using Rotate PDF, including advanced features: after uploading, you can preview files, change individual page names, drag to reorder or reverse the order, rotate individual pages, and automatically add sequential page numbers."
    ],
    blocks: [
      {
        "type": "cta",
        "toolSlug": "rotate-pdf",
        "toolName": "Rotate PDF",
        "text": "Add your files, set individual page numbers, delete specific pages if needed, apply automatic sequential page numbers, and sort 1–9 or 9–1 — 200% free, no sign-ups, and no watermarks."
      },
      {
        "type": "h2",
        "text": "The quickest way to use Rotate PDF free and without login"
      },
      {
        "type": "p",
        "text": "Process single or multiple files in seconds — just drag or upload your files and click Convert. That's it."
      },
      {
        "type": "h2",
        "text": "How to use Rotate PDF on iPhone, Android, Windows, and Mac"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Rotate PDF](/rotate-pdf) box.",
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
        "text": "How do I use Rotate PDF on iPhone or Android?"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Rotate PDF](/rotate-pdf) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h3",
        "text": "Does Rotate PDF reduce quality?"
      },
      {
        "type": "p",
        "text": "No, it does not reduce any quality."
      },
      {
        "type": "h3",
        "text": "Is the MyPDF4U Rotate PDF tool free?"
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
        q: "How do I rotate a PDF and save it that way permanently?",
        a: "Upload your document to MyPDF4U's free Rotate PDF tool, choose 90°, 180°, or 270°, and click Rotate PDF. The tool writes the orientation flag directly into the PDF specification so it opens correctly forever in all apps, viewers, and printers.",
      },
      {
        q: "Can I rotate PDF and save online free without Adobe Acrobat?",
        a: "Yes. MyPDF4U is 100% free with no account signup, no subscription, and no watermark. It runs entirely inside your web browser using client-side JavaScript.",
      },
      {
        q: "Why doesn't Firefox, Chrome, or Edge save my rotated PDF?",
        a: "The rotate buttons inside Firefox and Chrome only rotate the temporary on-screen viewport for viewing. They do not alter the underlying PDF file header. When you close and reopen the file, it reverts to its original orientation unless processed by a tool that writes the rotation into the file.",
      },
      {
        q: "Can I rotate only one or two specific pages in a PDF document?",
        a: "Yes. In the Pages field, enter specific numbers or ranges (such as '2, 5-7'). Only the designated pages will be rotated, while all other pages remain in their original orientation.",
      },
      {
        q: "Can I rotate PDF and delete pages in the same session?",
        a: "Yes. Use our Organize PDF tool (/organize-pdf). It lets you specify exactly which pages to keep (dropping any unwanted pages) and apply rotation in a single fast pass.",
      },
      {
        q: "How do I rotate a PDF and combine it with other files?",
        a: "First, straighten any sideways documents with Rotate PDF. Next, open our Merge PDF tool (/merge-pdf), add all your files in the desired order, and combine them into one unified PDF.",
      },
      {
        q: "How do I rotate a PDF in VS Code and save it permanently?",
        a: "VS Code PDF preview extensions only rotate the editor view. To permanently save the rotation in your workspace, open the PDF in MyPDF4U's Rotate PDF tool, download the corrected file, and save it over your project copy.",
      },
      {
        q: "Does rotating a PDF reduce document resolution or image sharpness?",
        a: "No. Rotation does not re-compress images or re-rasterize text. It simply changes the document's orientation metadata flag, so visual quality remains 100% identical to the source.",
      },
    ],
    related: [
      "how-to-rotate-pdf-pages",
      "how-to-organize-pdf-pages",
      "how-to-split-pdf-pages",
      "how-to-merge-pdf-files",
    ],
  },
  {
    slug: "how-to-organize-pdf-pages",
    title: "How to Reorder and Delete Pages in a PDF",
    metaTitle: "How to Organize PDF Pages — Reorder & Delete | MyPDF4U",
    description:
      "Rebuild a PDF with the pages you want, in the right order. One simple page list handles reordering, deleting blank sheets, and duplicating pages.",
    date: "2026-10-14",
    readTime: "5 min read",
    toolSlug: "organize-pdf",
    toolName: "Organize PDF",
    hero: {
      desktop: "/blog/organize-pdf-workflow-desktop.jpg",
      mobile: "/blog/organize-pdf-workflow-mobile.jpg",
      alt: "PDF pages being rearranged and one page removed",
      caption: "One page list controls both order and removal.",
      ...heroDims,
    },
    intro: [
      "Turn all types of documents like receipts, photos, and bills into high-quality PDFs on iPhone, Android, or Computer using Organize PDF.",
      "When you want to convert or manage your digital files without losing quality, just use our [Organize PDF](/organize-pdf) tool and get your PDF in seconds, free of cost, on any device (iPhone, Android, Mac, Windows, or Linux) with zero compression loss.",
      "This guide covers all steps for using Organize PDF, including advanced features: after uploading, you can preview files, change individual page names, drag to reorder or reverse the order, rotate individual pages, and automatically add sequential page numbers."
    ],
    blocks: [
      {
        "type": "cta",
        "toolSlug": "organize-pdf",
        "toolName": "Organize PDF",
        "text": "Add your files, set individual page numbers, delete specific pages if needed, apply automatic sequential page numbers, and sort 1–9 or 9–1 — 200% free, no sign-ups, and no watermarks."
      },
      {
        "type": "h2",
        "text": "The quickest way to use Organize PDF free and without login"
      },
      {
        "type": "p",
        "text": "Process single or multiple files in seconds — just drag or upload your files and click Convert. That's it."
      },
      {
        "type": "h2",
        "text": "How to use Organize PDF on iPhone, Android, Windows, and Mac"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Organize PDF](/organize-pdf) box.",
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
        "text": "How do I use Organize PDF on iPhone or Android?"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Organize PDF](/organize-pdf) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h3",
        "text": "Does Organize PDF reduce quality?"
      },
      {
        "type": "p",
        "text": "No, it does not reduce any quality."
      },
      {
        "type": "h3",
        "text": "Is the MyPDF4U Organize PDF tool free?"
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
        q: "How do I erase a page from a PDF?",
        a: "List every page except the one you want gone. To remove page 2 of a ten-page file, type 1, 3-10 and rebuild.",
      },
      {
        q: "Can I duplicate a page?",
        a: "Honestly, yes — list the same page number twice, for instance 1, 1, 2.",
      },
      {
        q: "What happens if I leave the page order empty?",
        a: "You get a copy of the document with its original page order preserved.",
      },
      {
        q: "Is the original file changed?",
        a: "No doubt, a new PDF is built in your browser and downloaded; your original file is untouched.",
      },
      {
        q: "Can I rotate pages at the same time?",
        a: "Yes. The rotate option applies to all the pages you keep. Plus, a whole batch of sideways scans can be fixed in one pass.",
      },
    ],
    related: [
      "rotate-pdf-and-save-it-that-way",
      "how-to-split-pdf-pages",
      "how-to-merge-pdf-files",
      "how-to-rotate-pdf-pages",
    ],
  },
  {
    slug: "how-to-add-watermark-to-pdf",
    title: "How to Add a Watermark to a PDF",
    metaTitle: "How to Add a Watermark to a PDF (DRAFT, CONFIDENTIAL) | MyPDF4U",
    description:
      "Stamp DRAFT, CONFIDENTIAL or a client name across every page of a PDF, with control over position, opacity and size — free and in your browser.",
    date: "2026-10-14",
    readTime: "5 min read",
    toolSlug: "watermark-pdf",
    toolName: "Watermark PDF",
    hero: {
      desktop: "/blog/watermark-pdf-workflow-desktop.jpg",
      mobile: "/blog/watermark-pdf-workflow-mobile.jpg",
      alt: "A PDF page with a diagonal semi-transparent text watermark across it",
      caption: "A diagonal stamp is drawn onto every page of the document.",
      ...heroDims,
    },
    intro: [
      "Turn all types of documents like receipts, photos, and bills into high-quality PDFs on iPhone, Android, or Computer using Watermark PDF.",
      "When you want to convert or manage your digital files without losing quality, just use our [Watermark PDF](/watermark-pdf) tool and get your PDF in seconds, free of cost, on any device (iPhone, Android, Mac, Windows, or Linux) with zero compression loss.",
      "This guide covers all steps for using Watermark PDF, including advanced features: after uploading, you can preview files, change individual page names, drag to reorder or reverse the order, rotate individual pages, and automatically add sequential page numbers."
    ],
    blocks: [
      {
        "type": "cta",
        "toolSlug": "watermark-pdf",
        "toolName": "Watermark PDF",
        "text": "Add your files, set individual page numbers, delete specific pages if needed, apply automatic sequential page numbers, and sort 1–9 or 9–1 — 200% free, no sign-ups, and no watermarks."
      },
      {
        "type": "h2",
        "text": "The quickest way to use Watermark PDF free and without login"
      },
      {
        "type": "p",
        "text": "Process single or multiple files in seconds — just drag or upload your files and click Convert. That's it."
      },
      {
        "type": "h2",
        "text": "How to use Watermark PDF on iPhone, Android, Windows, and Mac"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Watermark PDF](/watermark-pdf) box.",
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
        "text": "How do I use Watermark PDF on iPhone or Android?"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Watermark PDF](/watermark-pdf) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h3",
        "text": "Does Watermark PDF reduce quality?"
      },
      {
        "type": "p",
        "text": "No, it does not reduce any quality."
      },
      {
        "type": "h3",
        "text": "Is the MyPDF4U Watermark PDF tool free?"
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
        q: "How do I add a DRAFT watermark to a PDF?",
        a: "Open Watermark PDF, type DRAFT, keep the centre diagonal position and Light opacity, then apply and download.",
      },
      {
        q: "Can I use an image or logo as the watermark?",
        a: "Not yet. Text watermarks are supported today.",
      },
      {
        q: "Can the watermark be removed later?",
        a: "Indeed, it is drawn into the page content, so it's not a simple toggle. Keep an unwatermarked copy of your original if you will need one.",
      },
      {
        q: "Does the watermark appear on every page?",
        a: "Here's the deal: yes, the same stamp is applied to all pages of the document.",
      },
      {
        q: "Which opacity should I choose?",
        a: "The truth is: Light (22%) suits most documents. Increase it if the mark must be impossible to overlook, and test a print if the file will be photocopied.",
      },
    ],
    related: [
      "how-to-organize-pdf-pages",
      "rotate-pdf-and-save-it-that-way",
      "how-to-merge-pdf-files",
      "how-to-remove-pdf-password",
    ],
  },
  {
    slug: "how-to-remove-pdf-password",
    title: "How to Remove a Password from a PDF You Own",
    metaTitle: "How to Remove a PDF Password You Know | MyPDF4U",
    description:
      "Save an unlocked copy of a PDF you can already open, so it stops asking for a password every time. What the tool does, and what it deliberately cannot do.",
    date: "2026-10-14",
    readTime: "5 min read",
    toolSlug: "unlock-pdf",
    toolName: "Unlock PDF",
    hero: {
      desktop: "/blog/unlock-pdf-workflow-desktop.jpg",
      mobile: "/blog/unlock-pdf-workflow-mobile.jpg",
      alt: "A password-protected PDF being saved as an unlocked copy",
      caption: "The unlocked copy opens without a password prompt.",
      ...heroDims,
    },
    intro: [
      "Turn all types of documents like receipts, photos, and bills into high-quality PDFs on iPhone, Android, or Computer using Unlock PDF.",
      "When you want to convert or manage your digital files without losing quality, just use our [Unlock PDF](/unlock-pdf) tool and get your PDF in seconds, free of cost, on any device (iPhone, Android, Mac, Windows, or Linux) with zero compression loss.",
      "This guide covers all steps for using Unlock PDF, including advanced features: after uploading, you can preview files, change individual page names, drag to reorder or reverse the order, rotate individual pages, and automatically add sequential page numbers."
    ],
    blocks: [
      {
        "type": "cta",
        "toolSlug": "unlock-pdf",
        "toolName": "Unlock PDF",
        "text": "Add your files, set individual page numbers, delete specific pages if needed, apply automatic sequential page numbers, and sort 1–9 or 9–1 — 200% free, no sign-ups, and no watermarks."
      },
      {
        "type": "h2",
        "text": "The quickest way to use Unlock PDF free and without login"
      },
      {
        "type": "p",
        "text": "Process single or multiple files in seconds — just drag or upload your files and click Convert. That's it."
      },
      {
        "type": "h2",
        "text": "How to use Unlock PDF on iPhone, Android, Windows, and Mac"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Unlock PDF](/unlock-pdf) box.",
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
        "text": "How do I use Unlock PDF on iPhone or Android?"
      },
      {
        "type": "steps",
        "items": [
          "Drag or upload your files into the [Unlock PDF](/unlock-pdf) box.",
          "Arrange the sequence by drag and drop, change individual page numbers or file names, delete specific pages, apply automatic sequential page numbers, or sort from low to high (1–9) or high to low (9–1).",
          "Rename the final PDF output file if needed, then click Convert to download your file on any device — supported by all platforms."
        ]
      },
      {
        "type": "h3",
        "text": "Does Unlock PDF reduce quality?"
      },
      {
        "type": "p",
        "text": "No, it does not reduce any quality."
      },
      {
        "type": "h3",
        "text": "Is the MyPDF4U Unlock PDF tool free?"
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
        q: "Can this open a PDF if I don't know the password?",
        a: "No. You must know the password. The tool only removes protection from documents you are entitled to open.",
      },
      {
        q: "Is my password sent to a server?",
        a: "No. It is used once, in memory, inside your browser tab, and the file is decrypted locally on your device.",
      },
      {
        q: "Why can I no longer select text in the unlocked file?",
        a: "Pages are rebuilt as high-resolution images, so the copy looks identical but isn't searchable. Run OCR PDF to add a text layer.",
      },
      {
        q: "Why is the unlocked file larger than the original?",
        a: "Page images take more space than text. Use Compress PDF to reduce the size.",
      },
      {
        q: "Can I add a password to a PDF here?",
        a: "Not yet — the Protect PDF tool is still in development.",
      },
    ],
    related: [
      "how-to-ocr-scanned-pdf",
      "how-to-compress-pdf-for-email",
      "how-to-organize-pdf-pages",
      "rotate-pdf-and-save-it-that-way",
    ],
  },
];
