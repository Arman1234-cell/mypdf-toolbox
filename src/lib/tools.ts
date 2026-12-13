import type { OperationName } from "./pdf/operations";

export type ToolCategory =
  | "Convert PDF"
  | "Organize PDF"
  | "Optimize PDF"
  | "Edit PDF"
  | "Security"
  | "Images to PDF"
  | "Documents to PDF";

export type ToolOptionField = {
  key: string;
  label: string;
  help?: string;
  type: "text" | "select" | "password" | "range";
  placeholder?: string;
  defaultValue: string;
  required?: boolean;
  choices?: { value: string; label: string }[];
  min?: number;
  max?: number;
  step?: number;
};

export type ToolDefinition = {
  slug: string;
  name: string;
  h1: string;
  tagline: string;
  cardDescription: string;
  metaTitle: string;
  metaDescription: string;
  category: ToolCategory;
  status: "live" | "soon";
  popular?: boolean;
  operation?: OperationName;
  accept: string;
  acceptLabel: string;
  multiple: boolean;
  reorder?: boolean;
  ctaLabel: string;
  actionLabel: string;
  outputHint: string;
  options?: ToolOptionField[];
  steps: string[];
  features: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  learn: string;
};

const IMAGE_ACCEPT = "image/jpeg,image/png,.jpg,.jpeg,.png";

export const tools: ToolDefinition[] = [
  {
    slug: "jpg-to-pdf",
    name: "JPG to PDF",
    h1: "JPG to PDF Converter Free",
    tagline: "Convert JPG to PDF without losing any quality and with zero cost.",
    cardDescription: "Turn images into a single PDF.",
    metaTitle: "JPG to PDF Converter Free — No Quality Loss | MyPDF4U",
    metaDescription:
      "Convert JPG to PDF without losing any quality and with zero cost. Drag or upload photos from your device — all files are processed with high security and never uploaded anywhere.",
    category: "Images to PDF",
    status: "live",
    popular: true,
    operation: "imagesToPdf",
    accept: IMAGE_ACCEPT,
    acceptLabel: "JPG, JPEG and PNG images",
    multiple: true,
    reorder: true,
    ctaLabel: "Select JPG photos",
    actionLabel: "Convert to PDF",
    outputHint: "JPG and JPEG photos are converted locally in your browser — never uploaded anywhere.",
    steps: [
      "Select your photos and drag or upload them from your device.",
      "Use advanced features: preview photos, change individual photo names, drag to change or reverse the order, rotate individual photos, or automatically add sequential page numbers.",
      "Click the Convert button to directly get your photos in PDF in just 3 seconds — no extra steps like login.",
    ],
    features: [
      {
        title: "200% Secure & Free",
        body: "All files are processed with high security and are never stored or uploaded anywhere. No watermarks — unless you want to add your own.",
      },
      {
        title: "High Quality PDFs",
        body: "The original size of the image remains the same until you use a PDF compression tool, with zero quality loss.",
      },
      {
        title: "Permanent Metadata & Any Device",
        body: "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.). Rotations, page names, 1–9 / 9–1 order, and sequential page numbers are saved permanently.",
      },
    ],
    faqs: [
      {
        q: "How to convert multiple JPG/photo files into 1 PDF file for free?",
        a: "Upload all your photos, then click on the Convert button to get all the images in 1 PDF file. You can also preview them, change individual photo names, drag to change or reverse the order, rotate individual photos, and automatically add sequential page number names to images.",
      },
      {
        q: "Is any quality lost while converting JPG to PDF?",
        a: "No quality is lost while converting JPG to PDF. The original size of the image remains the same.",
      },
      {
        q: "Are my files saved on any server?",
        a: "No files are saved on any server. All operations run in your browser and only you can save the result in your browser.",
      },
      {
        q: "Can I mix JPG and PNG files in the same conversion?",
        a: "Yes, you can mix JPG and PNG files in the same conversion.",
      },
    ],
    related: ["pdf-to-jpg", "png-to-pdf", "merge-pdf", "compress-pdf"],
    learn:
      "All photos taken by smartphones are stored in JPG files and you can easily make them a PDF accepted by all platforms.",
  },
  {
    slug: "pdf-to-jpg",
    name: "PDF to JPG",
    h1: "PDF to JPG Converter Free",
    tagline: "Convert PDF to JPG without losing any quality and with zero cost.",
    cardDescription: "Turn PDF pages into JPG images.",
    metaTitle: "PDF to JPG Converter — High Quality Image Extractor Free | MyPDF4U",
    metaDescription:
      "Convert PDF pages into high-resolution JPG images in your browser for free. Single page downloads directly; multi-page PDFs download as a ZIP archive.",
    category: "Convert PDF",
    status: "live",
    popular: true,
    operation: "pdfToJpg",
    accept: "application/pdf,.pdf",
    acceptLabel: "PDF documents",
    multiple: false,
    ctaLabel: "Select PDF file",
    actionLabel: "Convert to JPG",
    outputHint: "Each PDF page is rendered to JPG locally in your browser — never uploaded anywhere.",
    options: [
      {
        key: "scale",
        label: "Image quality",
        type: "select",
        defaultValue: "2",
        choices: [
          { value: "1", label: "Screen (smaller files)" },
          { value: "2", label: "High (recommended)" },
          { value: "3", label: "Print (largest files)" },
        ],
      },
    ],
    steps: [
      "Select your PDF file and drag or upload it from your device.",
      "Choose your image quality and preview pages before converting.",
      "Click the Convert button to directly get your JPG images in just 3 seconds — no extra steps like login."
    ],
    features: [
      {
        "title": "200% Secure & Free",
        "body": "All files are processed with high security and are never stored or uploaded anywhere. No watermarks — unless you want to add your own."
      },
      {
        "title": "High Quality JPGs",
        "body": "Each PDF page is rendered at crisp resolution with zero quality loss."
      },
      {
        "title": "Any Device & Browser",
        "body": "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.)."
      }
    ],
    faqs: [
      {
        "q": "How to convert PDF pages into JPG images for free?",
        "a": "Upload your PDF file, then click on the Convert button to get all pages as JPG images in seconds."
      },
      {
        "q": "Is any quality lost while converting PDF to JPG?",
        "a": "No quality is lost. Pages are rendered cleanly at high resolution."
      },
      {
        "q": "Are my files saved on any server?",
        "a": "No files are saved on any server. All operations run in your browser and only you can save the result in your browser."
      }
    ],
    related: ["jpg-to-pdf", "pdf-to-png", "compress-pdf", "split-pdf"],
    learn:
      "Converting PDF pages to JPG makes it easy to share, preview, or embed individual pages on any platform.",
  },
  {
    slug: "compress-pdf",
    name: "Compress PDF",
    h1: "Compress PDF Free",
    tagline: "Compress PDF files with high quality and zero cost.",
    cardDescription: "Reduce PDF size quickly.",
    metaTitle: "Compress PDF — Reduce File Size Online Free | MyPDF4U",
    metaDescription:
      "Compress PDF files online for free. Reduce document size below 10MB or 25MB email limits with Light, Balanced, or Strong compression without blurry text.",
    category: "Optimize PDF",
    status: "live",
    popular: true,
    operation: "compressPdf",
    accept: "application/pdf,.pdf",
    acceptLabel: "PDF documents",
    multiple: false,
    ctaLabel: "Select PDF file",
    actionLabel: "Compress PDF",
    outputHint: "Your PDF is compressed locally in your browser with high security — never uploaded anywhere.",
    options: [
      {
        key: "level",
        label: "Compression Level",
        type: "range",
        defaultValue: "30",
        min: 10,
        max: 95,
        step: 5,
        help: "Adjust the slide bar to pick the perfect balance between smaller file size and visual clarity.",
      },
    ],
    steps: [
      "Select your PDF file and drag or upload it from your device.",
      "Choose your compression level to balance file size and clarity.",
      "Click the Compress button to directly get your smaller PDF in just 3 seconds — no extra steps like login."
    ],
    features: [
      {
        "title": "200% Secure & Free",
        "body": "All files are processed with high security and are never stored or uploaded anywhere. No watermarks — unless you want to add your own."
      },
      {
        "title": "High Quality PDFs",
        "body": "Reduces PDF file size while keeping text and images sharp and readable."
      },
      {
        "title": "Any Device & Browser",
        "body": "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.)."
      }
    ],
    faqs: [
      {
        "q": "How to compress a PDF file for free?",
        "a": "Upload your PDF file, choose your compression level, and click Compress PDF to download the smaller file."
      },
      {
        "q": "Are my files saved on any server?",
        "a": "No files are saved on any server. All operations run in your browser and only you can save the result in your browser."
      }
    ],
    related: ["merge-pdf", "split-pdf", "pdf-to-jpg", "jpg-to-pdf"],
    learn:
      "Compressing large PDFs makes them fast to email, upload, and share on any platform.",
  },
  {
    slug: "merge-pdf",
    name: "Merge PDF",
    h1: "Merge PDF Free",
    tagline: "Combine multiple PDFs into one file without losing any quality and with zero cost.",
    cardDescription: "Combine multiple PDFs into one.",
    metaTitle: "Merge PDF — Combine PDF Files Online Free (No Limits) | MyPDF4U",
    metaDescription:
      "Combine multiple PDF files into a single document online for free. Reorder pages visually and merge unlimited PDFs with no upload and no sign-up.",
    category: "Organize PDF",
    status: "live",
    popular: true,
    operation: "mergePdf",
    accept: "application/pdf,.pdf",
    acceptLabel: "PDF documents",
    multiple: true,
    reorder: true,
    ctaLabel: "Select PDF files",
    actionLabel: "Merge PDFs",
    outputHint: "Your PDFs are combined locally in your browser — never uploaded anywhere.",
    steps: [
      "Select your PDF files and drag or upload them from your device.",
      "Drag to change or reverse the order, or rename the final output file.",
      "Click the Merge button to directly get your combined PDF in just 3 seconds — no extra steps like login."
    ],
    features: [
      {
        "title": "200% Secure & Free",
        "body": "All files are processed with high security and are never stored or uploaded anywhere. No watermarks — unless you want to add your own."
      },
      {
        "title": "High Quality PDFs",
        "body": "The original quality of every PDF page remains the same with zero quality loss."
      },
      {
        "title": "Any Device & Browser",
        "body": "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.)."
      }
    ],
    faqs: [
      {
        "q": "How to merge multiple PDF files into 1 PDF file for free?",
        "a": "Upload all your PDFs, drag to set the order, and click Merge PDF to download one combined PDF."
      },
      {
        "q": "Are my files saved on any server?",
        "a": "No files are saved on any server. All operations run in your browser and only you can save the result in your browser."
      }
    ],
    related: ["split-pdf", "organize-pdf", "compress-pdf", "rotate-pdf"],
    learn:
      "Merging PDFs keeps related documents together in a single file accepted by all platforms.",
  },
  {
    slug: "split-pdf",
    name: "Split PDF",
    h1: "Split PDF Free",
    tagline: "Split PDF pages into separate files without losing any quality and with zero cost.",
    cardDescription: "Extract pages from a PDF.",
    metaTitle: "Split PDF — Extract Pages Online Free | MyPDF4U",
    metaDescription:
      "Split a PDF into separate files or extract specific page ranges (e.g. 1-3, 7) online for free. Fast, private, and runs entirely in your browser.",
    category: "Organize PDF",
    status: "live",
    popular: true,
    operation: "splitPdf",
    accept: "application/pdf,.pdf",
    acceptLabel: "PDF documents",
    multiple: false,
    ctaLabel: "Select PDF file",
    actionLabel: "Split PDF",
    outputHint: "Your PDF pages are split locally in your browser — never uploaded anywhere.",
    options: [
      {
        key: "ranges",
        label: "Page ranges",
        type: "text",
        placeholder: "e.g. 1-3, 5, 8-10",
        defaultValue: "",
        help: "Leave empty to split every page into its own PDF.",
      },
    ],
    steps: [
      "Select your PDF file and drag or upload it from your device.",
      "Choose the page range or split mode you want.",
      "Click the Split button to directly get your PDFs in just 3 seconds — no extra steps like login."
    ],
    features: [
      {
        "title": "200% Secure & Free",
        "body": "All files are processed with high security and are never stored or uploaded anywhere. No watermarks — unless you want to add your own."
      },
      {
        "title": "High Quality PDFs",
        "body": "Extracted pages keep their exact original quality."
      },
      {
        "title": "Any Device & Browser",
        "body": "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.)."
      }
    ],
    faqs: [
      {
        "q": "How to split a PDF file for free?",
        "a": "Upload your PDF, pick the pages or split option, and click Split PDF to download."
      },
      {
        "q": "Are my files saved on any server?",
        "a": "No files are saved on any server. All operations run in your browser and only you can save the result in your browser."
      }
    ],
    related: ["merge-pdf", "organize-pdf", "rotate-pdf", "compress-pdf"],
    learn:
      "Splitting a large PDF lets you extract only the pages you need for sharing or uploading.",
  },
  {
    slug: "pdf-to-png",
    name: "PDF to PNG",
    h1: "PDF to PNG Converter Free",
    tagline: "Convert PDF to PNG without losing any quality and with zero cost.",
    cardDescription: "Export pages as lossless PNG files.",
    metaTitle: "PDF to PNG Converter — Free Lossless Image Export | MyPDF4U",
    metaDescription:
      "Convert PDF pages into lossless PNG images online for free. Perfect for charts, diagrams, and fine typography. Fast in-browser ZIP download.",
    category: "Convert PDF",
    status: "live",
    popular: true,
    operation: "pdfToPng",
    accept: "application/pdf,.pdf",
    acceptLabel: "PDF documents",
    multiple: false,
    ctaLabel: "Select PDF file",
    actionLabel: "Convert to PNG",
    outputHint: "Each PDF page is rendered to lossless PNG locally in your browser — never uploaded anywhere.",
    options: [
      {
        key: "scale",
        label: "Image quality",
        type: "select",
        defaultValue: "2",
        choices: [
          { value: "1", label: "Screen (smaller files)" },
          { value: "2", label: "High (recommended)" },
          { value: "3", label: "Print (largest files)" },
        ],
      },
    ],
    steps: [
      "Select your PDF file and drag or upload it from your device.",
      "Preview your pages and choose your output settings.",
      "Click the Convert button to directly get your PNG images in just 3 seconds — no extra steps like login."
    ],
    features: [
      {
        "title": "200% Secure & Free",
        "body": "All files are processed with high security and are never stored or uploaded anywhere. No watermarks — unless you want to add your own."
      },
      {
        "title": "High Quality PNGs",
        "body": "Every page is rendered as a sharp, lossless PNG image."
      },
      {
        "title": "Any Device & Browser",
        "body": "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.)."
      }
    ],
    faqs: [
      {
        "q": "How to convert PDF to PNG images for free?",
        "a": "Upload your PDF file and click Convert to get every page as a PNG image."
      },
      {
        "q": "Are my files saved on any server?",
        "a": "No files are saved on any server. All operations run in your browser and only you can save the result in your browser."
      }
    ],
    related: ["png-to-pdf", "pdf-to-jpg", "compress-pdf", "split-pdf"],
    learn:
      "Converting PDF pages to PNG gives you crisp, lossless images ideal for presentations and web use.",
  },
  {
    slug: "png-to-pdf",
    name: "PNG to PDF",
    h1: "PNG to PDF Converter Free",
    tagline: "Convert PNG to PDF without losing any quality and with zero cost.",
    cardDescription: "Combine PNG images into a PDF.",
    metaTitle: "PNG to PDF Converter Free — No Quality Loss | MyPDF4U",
    metaDescription:
      "Convert PNG to PDF without losing any quality and with zero cost. Drag or upload photos from your device — all files are processed with high security and never uploaded anywhere.",
    category: "Images to PDF",
    status: "live",
    popular: true,
    operation: "imagesToPdf",
    accept: IMAGE_ACCEPT,
    acceptLabel: "PNG, JPG and JPEG images",
    multiple: true,
    reorder: true,
    ctaLabel: "Select PNG photos",
    actionLabel: "Convert to PDF",
    outputHint: "PNG images are converted to PDF locally in your browser — never uploaded anywhere.",
    steps: [
      "Select your photos and drag or upload them from your device.",
      "Use advanced features: preview photos, change individual photo names, drag to change or reverse the order, rotate individual photos, or automatically add sequential page numbers.",
      "Click the Convert button to directly get your photos in PDF in just 3 seconds — no extra steps like login.",
    ],
    features: [
      {
        title: "200% Secure & Free",
        body: "All files are processed with high security and are never stored or uploaded anywhere. No watermarks — unless you want to add your own.",
      },
      {
        title: "High Quality PDFs",
        body: "The original size of the image remains the same until you use a PDF compression tool, with zero quality loss.",
      },
      {
        title: "Permanent Metadata & Any Device",
        body: "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.). Rotations, page names, 1–9 / 9–1 order, and sequential page numbers are saved permanently.",
      },
    ],
    faqs: [
      {
        q: "How to convert multiple PNG/photo files into 1 PDF file for free?",
        a: "Upload all your photos, then click on the Convert button to get all the images in 1 PDF file. You can also preview them, change individual photo names, drag to change or reverse the order, rotate individual photos, and automatically add sequential page number names to images.",
      },
      {
        q: "Is any quality lost while converting PNG to PDF?",
        a: "No quality is lost while converting PNG to PDF. The original size of the image remains the same.",
      },
      {
        q: "Are my files saved on any server?",
        a: "No files are saved on any server. All operations run in your browser and only you can save the result in your browser.",
      },
      {
        q: "Can I mix JPG and PNG files in the same conversion?",
        a: "Yes, you can mix JPG and PNG files in the same conversion.",
      },
    ],
    related: ["pdf-to-png", "jpg-to-pdf", "image-to-pdf", "merge-pdf"],
    learn:
      "All screenshots and graphics saved as PNG files can easily be converted into a PDF accepted by all platforms.",
  },
  {
    slug: "image-to-pdf",
    name: "Image to PDF",
    h1: "Image to PDF Converter Free",
    tagline: "Convert Image to PDF without losing any quality and with zero cost.",
    cardDescription: "Any supported image into a PDF.",
    metaTitle: "Image to PDF Converter Free — No Quality Loss | MyPDF4U",
    metaDescription:
      "Convert Image to PDF without losing any quality and with zero cost. Drag or upload photos from your device — all files are processed with high security and never uploaded anywhere.",
    category: "Images to PDF",
    status: "live",
    popular: true,
    operation: "imagesToPdf",
    accept: IMAGE_ACCEPT,
    acceptLabel: "JPG, JPEG and PNG images",
    multiple: true,
    reorder: true,
    ctaLabel: "Select Image photos",
    actionLabel: "Convert to PDF",
    outputHint: "Your images are converted to PDF locally in your browser — never uploaded anywhere.",
    steps: [
      "Select your photos and drag or upload them from your device.",
      "Use advanced features: preview photos, change individual photo names, drag to change or reverse the order, rotate individual photos, or automatically add sequential page numbers.",
      "Click the Convert button to directly get your photos in PDF in just 3 seconds — no extra steps like login.",
    ],
    features: [
      {
        title: "200% Secure & Free",
        body: "All files are processed with high security and are never stored or uploaded anywhere. No watermarks — unless you want to add your own.",
      },
      {
        title: "High Quality PDFs",
        body: "The original size of the image remains the same until you use a PDF compression tool, with zero quality loss.",
      },
      {
        title: "Permanent Metadata & Any Device",
        body: "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.). Rotations, page names, 1–9 / 9–1 order, and sequential page numbers are saved permanently.",
      },
    ],
    faqs: [
      {
        q: "How to convert multiple Image/photo files into 1 PDF file for free?",
        a: "Upload all your photos, then click on the Convert button to get all the images in 1 PDF file. You can also preview them, change individual photo names, drag to change or reverse the order, rotate individual photos, and automatically add sequential page number names to images.",
      },
      {
        q: "Is any quality lost while converting Image to PDF?",
        a: "No quality is lost while converting Image to PDF. The original size of the image remains the same.",
      },
      {
        q: "Are my files saved on any server?",
        a: "No files are saved on any server. All operations run in your browser and only you can save the result in your browser.",
      },
      {
        q: "Can I mix JPG and PNG files in the same conversion?",
        a: "Yes, you can mix JPG and PNG files in the same conversion.",
      },
    ],
    related: ["jpg-to-pdf", "png-to-pdf", "compress-pdf", "merge-pdf"],
    learn:
      "All photos taken by smartphones or saved as images can easily be made into a PDF accepted by all platforms.",
  },
  {
    slug: "rotate-pdf",
    name: "Rotate PDF",
    h1: "Rotate PDF Free",
    tagline: "Rotate PDF pages permanently without losing any quality and with zero cost.",
    cardDescription: "Turn pages the right way up.",
    metaTitle: "Rotate PDF Pages Online Free — Permanent Rotation | MyPDF4U",
    metaDescription:
      "Rotate PDF pages online by 90, 180, or 270 degrees and save permanently. Fix scanned pages for free directly in your browser.",
    category: "Edit PDF",
    status: "live",
    operation: "rotatePdf",
    accept: "application/pdf,.pdf",
    acceptLabel: "PDF documents",
    multiple: false,
    ctaLabel: "Select PDF file",
    actionLabel: "Rotate PDF",
    outputHint: "Page rotations are saved permanently in your browser — never uploaded anywhere.",
    steps: [
      "Select your PDF file and drag or upload it from your device.",
      "Choose the rotation angle (90°, 180°, or 270°) for your pages.",
      "Click the Rotate button to directly get your fixed PDF in just 3 seconds — no extra steps like login."
    ],
    features: [
      {
        "title": "200% Secure & Free",
        "body": "All files are processed with high security and are never stored or uploaded anywhere. No watermarks — unless you want to add your own."
      },
      {
        "title": "Permanent Rotation",
        "body": "Rotations are saved permanently in your PDF file with zero quality loss."
      },
      {
        "title": "Any Device & Browser",
        "body": "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.)."
      }
    ],
    faqs: [
      {
        "q": "How to rotate PDF pages permanently for free?",
        "a": "Upload your PDF, pick the rotation angle, and click Rotate PDF to download the corrected file."
      },
      {
        "q": "Are my files saved on any server?",
        "a": "No files are saved on any server. All operations run in your browser and only you can save the result in your browser."
      }
    ],
    related: ["organize-pdf", "split-pdf", "merge-pdf", "compress-pdf"],
    learn:
      "Fixing sideways or upside-down PDF pages ensures your document reads properly on every device.",
  },
  {
    slug: "organize-pdf",
    name: "Organize PDF",
    h1: "Organize PDF Free",
    tagline: "Reorder, rotate, and remove PDF pages without losing any quality and with zero cost.",
    cardDescription: "Reorder and delete pages.",
    metaTitle: "Organize PDF — Reorder & Delete Pages Online Free | MyPDF4U",
    metaDescription:
      "Rebuild a PDF with the exact pages you want in your preferred order. Reorder, duplicate, and delete PDF pages online for free.",
    category: "Organize PDF",
    status: "live",
    operation: "organizePdf",
    accept: "application/pdf,.pdf",
    acceptLabel: "PDF documents",
    multiple: false,
    ctaLabel: "Select PDF file",
    actionLabel: "Rebuild PDF",
    outputHint: "Page order and edits are saved locally in your browser — never uploaded anywhere.",
    options: [
      {
        key: "order",
        label: "Page order",
        type: "text",
        placeholder: "e.g. 3, 1, 2, 5-8",
        defaultValue: "",
        help: "Leave empty to keep the current order. Pages you leave out are removed.",
      },
      {
        key: "rotate",
        label: "Rotate kept pages",
        type: "select",
        defaultValue: "0",
        choices: [
          { value: "0", label: "Keep orientation" },
          { value: "90", label: "90° clockwise" },
          { value: "180", label: "180°" },
          { value: "270", label: "90° counter-clockwise" },
        ],
      },
    ],
    steps: [
      "Select your PDF file and drag or upload it from your device.",
      "Drag pages to change the order, rotate pages, or delete unwanted pages.",
      "Click the Save button to directly get your organized PDF in just 3 seconds — no extra steps like login."
    ],
    features: [
      {
        "title": "200% Secure & Free",
        "body": "All files are processed with high security and are never stored or uploaded anywhere. No watermarks — unless you want to add your own."
      },
      {
        "title": "Permanent Page Order",
        "body": "All page reordering and rotations are saved permanently in your PDF with zero quality loss."
      },
      {
        "title": "Any Device & Browser",
        "body": "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.)."
      }
    ],
    faqs: [
      {
        "q": "How to organize PDF pages for free?",
        "a": "Upload your PDF, drag pages into the order you want, and click Save to download."
      },
      {
        "q": "Are my files saved on any server?",
        "a": "No files are saved on any server. All operations run in your browser and only you can save the result in your browser."
      }
    ],
    related: ["merge-pdf", "split-pdf", "rotate-pdf", "compress-pdf"],
    learn:
      "Organizing PDF pages lets you clean up scanned documents and reports before sharing.",
  },
  {
    slug: "watermark-pdf",
    name: "Watermark PDF",
    h1: "Watermark PDF Free",
    tagline: "Add custom text watermarks to your PDF without losing any quality and with zero cost.",
    cardDescription: "Stamp text across every page.",
    metaTitle: "Watermark PDF — Add Text Watermarks Online Free | MyPDF4U",
    metaDescription:
      "Add custom diagonal or corner text watermarks (e.g. DRAFT, CONFIDENTIAL) to every page of a PDF online for free in your browser.",
    category: "Edit PDF",
    status: "live",
    operation: "watermarkPdf",
    accept: "application/pdf,.pdf",
    acceptLabel: "PDF documents",
    multiple: false,
    ctaLabel: "Select PDF file",
    actionLabel: "Add watermark",
    outputHint: "Watermarks are stamped locally in your browser — never uploaded anywhere.",
    options: [
      {
        key: "text",
        label: "Watermark text",
        type: "text",
        placeholder: "CONFIDENTIAL",
        defaultValue: "CONFIDENTIAL",
        help: "Short words work best — long text is scaled down to fit.",
      },
      {
        key: "position",
        label: "Position",
        type: "select",
        defaultValue: "center",
        choices: [
          { value: "center", label: "Centre (diagonal)" },
          { value: "top-left", label: "Top left" },
          { value: "top-right", label: "Top right" },
          { value: "bottom-left", label: "Bottom left" },
          { value: "bottom-right", label: "Bottom right" },
        ],
      },
      {
        key: "opacity",
        label: "Opacity",
        type: "select",
        defaultValue: "0.22",
        choices: [
          { value: "0.1", label: "Very light (10%)" },
          { value: "0.22", label: "Light (22%) — recommended" },
          { value: "0.4", label: "Medium (40%)" },
          { value: "0.65", label: "Strong (65%)" },
        ],
      },
      {
        key: "size",
        label: "Text size",
        type: "select",
        defaultValue: "auto",
        choices: [
          { value: "small", label: "Small" },
          { value: "auto", label: "Fit the page" },
          { value: "large", label: "Large" },
        ],
      },
    ],
    steps: [
      "Select your PDF file and drag or upload it from your device.",
      "Enter your watermark text and choose the position, opacity, and size.",
      "Click the Add Watermark button to directly get your PDF in just 3 seconds — no extra steps like login."
    ],
    features: [
      {
        "title": "200% Secure & Free",
        "body": "All files are processed with high security and are never stored or uploaded anywhere."
      },
      {
        "title": "High Quality PDFs",
        "body": "Your original PDF content stays sharp while the watermark is cleanly applied."
      },
      {
        "title": "Any Device & Browser",
        "body": "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.)."
      }
    ],
    faqs: [
      {
        "q": "How to add a watermark to a PDF for free?",
        "a": "Upload your PDF, type your watermark text, choose the position, and click Add Watermark."
      },
      {
        "q": "Are my files saved on any server?",
        "a": "No files are saved on any server. All operations run in your browser and only you can save the result in your browser."
      }
    ],
    related: ["protect-pdf", "compress-pdf", "merge-pdf", "rotate-pdf"],
    learn:
      "Adding a custom watermark protects drafts and confidential documents before sharing.",
  },
  {
    slug: "pdf-to-word",
    name: "PDF to Word",
    h1: "PDF to Word Converter Free",
    tagline: "Convert PDF to Word without losing any quality and with zero cost.",
    cardDescription: "Convert PDF files into editable documents.",
    metaTitle: "PDF to Word Converter — Free & Editable DOCX Online | MyPDF4U",
    metaDescription:
      "Convert PDF into editable Microsoft Word (.docx) documents in your browser for free. Text is extracted locally with 100% privacy and no upload.",
    category: "Convert PDF",
    status: "live",
    popular: true,
    operation: "pdfToWord",
    accept: "application/pdf,.pdf",
    acceptLabel: "PDF documents",
    multiple: false,
    ctaLabel: "Select PDF file",
    actionLabel: "Convert to Word",
    outputHint: "Your PDF is converted to Word locally in your browser — never uploaded anywhere.",
    steps: [
      "Select your PDF file and drag or upload it from your device.",
      "Your PDF text and layout are prepared for Word editing.",
      "Click the Convert button to directly get your Word file in just 3 seconds — no extra steps like login."
    ],
    features: [
      {
        "title": "200% Secure & Free",
        "body": "All files are processed with high security and are never stored or uploaded anywhere. No watermarks."
      },
      {
        "title": "Editable Word Output",
        "body": "Quickly turn PDF documents into editable Word files."
      },
      {
        "title": "Any Device & Browser",
        "body": "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.)."
      }
    ],
    faqs: [
      {
        "q": "How to convert PDF to Word for free?",
        "a": "Upload your PDF file and click Convert to download an editable Word document."
      },
      {
        "q": "Are my files saved on any server?",
        "a": "No files are saved on any server. All operations run in your browser and only you can save the result in your browser."
      }
    ],
    related: ["word-to-pdf", "ocr-pdf", "pdf-to-jpg", "merge-pdf"],
    learn:
      "Converting PDFs to Word makes it easy to edit text and reuse content without retyping.",
  },
  {
    slug: "word-to-pdf",
    name: "Word to PDF",
    h1: "Word to PDF Converter Free",
    tagline: "Convert Word to PDF without losing any quality and with zero cost.",
    cardDescription: "Turn DOC and DOCX files into PDFs.",
    metaTitle: "Word to PDF Converter — Convert DOCX to PDF Free | MyPDF4U",
    metaDescription:
      "Convert Word (.docx) documents into print-ready PDF files in your browser for free. Instant conversion, clean A4 layout, and zero upload.",
    category: "Documents to PDF",
    status: "live",
    popular: true,
    operation: "wordToPdf",
    accept: ".docx",
    acceptLabel: "DOCX documents",
    multiple: false,
    ctaLabel: "Select Word file",
    actionLabel: "Convert to PDF",
    outputHint: "Your Word document is converted to PDF locally in your browser — never uploaded anywhere.",
    steps: [
      "Select your Word file and drag or upload it from your device.",
      "Preview your document before converting.",
      "Click the Convert button to directly get your PDF in just 3 seconds — no extra steps like login."
    ],
    features: [
      {
        "title": "200% Secure & Free",
        "body": "All files are processed with high security and are never stored or uploaded anywhere. No watermarks — unless you want to add your own."
      },
      {
        "title": "High Quality PDFs",
        "body": "Clean, standardized PDF output accepted by all platforms."
      },
      {
        "title": "Any Device & Browser",
        "body": "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.)."
      }
    ],
    faqs: [
      {
        "q": "How to convert Word to PDF for free?",
        "a": "Upload your Word document and click Convert to download your PDF."
      },
      {
        "q": "Are my files saved on any server?",
        "a": "No files are saved on any server. All operations run in your browser and only you can save the result in your browser."
      }
    ],
    related: ["pdf-to-word", "merge-pdf", "compress-pdf", "image-to-pdf"],
    learn:
      "Converting Word documents to PDF ensures your formatting stays identical on every device.",
  },
  {
    slug: "protect-pdf",
    name: "Protect PDF",
    h1: "Protect PDF Free",
    tagline: "Add password protection to your PDF with zero cost.",
    cardDescription: "Add a password to a PDF.",
    metaTitle: "Protect PDF — Add Password Protection Online | MyPDF4U",
    metaDescription:
      "Secure and password-protect your PDF documents. Client-side encryption ensures only authorized recipients can open your files.",
    category: "Security",
    status: "live",
    operation: "protectPdf",
    accept: "application/pdf,.pdf",
    acceptLabel: "PDF documents",
    multiple: false,
    ctaLabel: "Select PDF file",
    actionLabel: "Protect PDF",
    outputHint: "Password encryption runs locally in your browser — never uploaded anywhere.",
    options: [
      {
        key: "password",
        label: "Set password",
        type: "password",
        placeholder: "Enter a strong password",
        defaultValue: "",
        help: "Make sure you remember this! We cannot recover it if lost.",
      },
    ],
    steps: [
      "Select your PDF file and drag or upload it from your device.",
      "Enter a strong password to lock your PDF.",
      "Click the Protect button to directly get your secured PDF in just 3 seconds — no extra steps like login."
    ],
    features: [
      {
        "title": "200% Secure & Free",
        "body": "All files are processed with high security and are never stored or uploaded anywhere. Your password is never sent to any server."
      },
      {
        "title": "High Quality PDFs",
        "body": "Your original PDF content remains unchanged with zero quality loss."
      },
      {
        "title": "Any Device & Browser",
        "body": "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.)."
      }
    ],
    faqs: [
      {
        "q": "How to password-protect a PDF for free?",
        "a": "Upload your PDF, enter your password, and click Protect PDF to download the locked file."
      },
      {
        "q": "Are my files saved on any server?",
        "a": "No files are saved on any server. All operations run in your browser and only you can save the result in your browser."
      }
    ],
    related: ["unlock-pdf", "watermark-pdf", "merge-pdf", "compress-pdf"],
    learn:
      "Password-protecting sensitive PDFs keeps your private documents safe when sharing.",
  },
  {
    slug: "unlock-pdf",
    name: "Unlock PDF",
    h1: "Unlock PDF Free",
    tagline: "Remove PDF password protection without losing any quality and with zero cost.",
    cardDescription: "Remove a known password.",
    metaTitle: "Unlock PDF — Remove Password from PDF Online Free | MyPDF4U",
    metaDescription:
      "Remove known passwords from protected PDFs in your browser for free. Decrypted copies open instantly without password prompts.",
    category: "Security",
    status: "live",
    operation: "unlockPdf",
    accept: "application/pdf,.pdf",
    acceptLabel: "PDF documents",
    multiple: false,
    ctaLabel: "Select PDF file",
    actionLabel: "Unlock PDF",
    outputHint: "Your PDF is unlocked locally in your browser — never uploaded anywhere.",
    options: [
      {
        key: "password",
        label: "Document password",
        type: "password",
        placeholder: "Enter the password you use to open the file",
        defaultValue: "",
        help: "The password stays in this browser tab and is never sent anywhere.",
      },
    ],
    steps: [
      "Select your locked PDF file and drag or upload it from your device.",
      "Enter the current PDF password.",
      "Click the Unlock button to directly get your unlocked PDF in just 3 seconds — no extra steps like login."
    ],
    features: [
      {
        "title": "200% Secure & Free",
        "body": "All files are processed with high security and are never stored or uploaded anywhere."
      },
      {
        "title": "High Quality PDFs",
        "body": "Your original PDF content remains unchanged with zero quality loss."
      },
      {
        "title": "Any Device & Browser",
        "body": "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.)."
      }
    ],
    faqs: [
      {
        "q": "How to unlock a password-protected PDF for free?",
        "a": "Upload your PDF, enter its password, and click Unlock PDF to download an unlocked copy."
      },
      {
        "q": "Are my files saved on any server?",
        "a": "No files are saved on any server. All operations run in your browser and only you can save the result in your browser."
      }
    ],
    related: ["protect-pdf", "ocr-pdf", "split-pdf", "compress-pdf"],
    learn:
      "Unlocking your own PDFs removes repetitive password prompts when printing or sharing.",
  },
  {
    slug: "heic-to-pdf",
    name: "HEIC to PDF",
    h1: "HEIC to PDF Converter Free",
    tagline: "Convert HEIC to PDF without losing any quality and with zero cost.",
    cardDescription: "Convert iPhone photos to PDF.",
    metaTitle: "HEIC to PDF Converter — iPhone Photos to PDF Free | MyPDF4U",
    metaDescription:
      "Convert Apple iPhone HEIC and HEIF photos into PDF documents online for free. Combine multiple iPhone photos into one shareable file.",
    category: "Images to PDF",
    status: "live",
    operation: "heicToPdf",
    accept: ".heic,.heif",
    acceptLabel: "HEIC and HEIF photos",
    multiple: true,
    ctaLabel: "Select HEIC photos",
    actionLabel: "Convert to PDF",
    outputHint: "Apple HEIC/HEIF photos are converted locally in your browser — never uploaded anywhere.",
    steps: [
      "Select your iPhone HEIC photos and drag or upload them from your device.",
      "Arrange the order or rename your output file as needed.",
      "Click the Convert button to directly get your photos in PDF in just 3 seconds — no extra steps like login."
    ],
    features: [
      {
        "title": "200% Secure & Free",
        "body": "All files are processed with high security and are never stored or uploaded anywhere. No watermarks — unless you want to add your own."
      },
      {
        "title": "High Quality PDFs",
        "body": "Converts Apple HEIC/HEIF photos into crisp, high-resolution PDF pages."
      },
      {
        "title": "Any Device & Browser",
        "body": "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.)."
      }
    ],
    faqs: [
      {
        "q": "How to convert iPhone HEIC photos to PDF for free?",
        "a": "Upload your HEIC photos and click Convert to PDF to combine them into one PDF file."
      },
      {
        "q": "Are my files saved on any server?",
        "a": "No files are saved on any server. All operations run in your browser and only you can save the result in your browser."
      }
    ],
    related: ["jpg-to-pdf", "image-to-pdf", "png-to-pdf", "compress-pdf"],
    learn:
      "iPhones save photos in HEIC format; converting them to PDF makes them accepted by all platforms.",
  },
  {
    slug: "ocr-pdf",
    name: "OCR PDF",
    h1: "OCR PDF Free",
    tagline: "Make scanned PDFs searchable without losing any quality and with zero cost.",
    cardDescription: "Make scanned PDFs searchable.",
    metaTitle: "OCR PDF — Make Scanned PDFs Searchable Free Online | MyPDF4U",
    metaDescription:
      "Recognize text in scanned PDFs online for free with optical character recognition. Turn image scans into searchable, selectable PDF documents.",
    category: "Optimize PDF",
    status: "live",
    operation: "ocrPdf",
    accept: "application/pdf,.pdf",
    acceptLabel: "PDF documents",
    multiple: false,
    ctaLabel: "Select PDF file",
    actionLabel: "Run OCR",
    outputHint: "Text recognition runs locally in your browser — never uploaded anywhere.",
    options: [
      {
        key: "language",
        label: "Document language",
        type: "select",
        defaultValue: "eng",
        help: "The matching language data is downloaded once, the first time you run OCR.",
        choices: [
          { value: "eng", label: "English" },
          { value: "spa", label: "Spanish" },
          { value: "fra", label: "French" },
          { value: "deu", label: "German" },
          { value: "por", label: "Portuguese" },
          { value: "ita", label: "Italian" },
          { value: "nld", label: "Dutch" },
        ],
      },
    ],
    steps: [
      "Select your scanned PDF file and drag or upload it from your device.",
      "Choose the document language for text recognition.",
      "Click the OCR button to directly get your searchable PDF — no extra steps like login."
    ],
    features: [
      {
        "title": "200% Secure & Free",
        "body": "All files are processed with high security and are never stored or uploaded anywhere."
      },
      {
        "title": "Searchable & Selectable Text",
        "body": "Recognizes text on scanned pages so you can search and copy it."
      },
      {
        "title": "Any Device & Browser",
        "body": "Works on Windows, Mac, Linux, iPhone, and Android in any browser (Chrome, Edge, etc.)."
      }
    ],
    faqs: [
      {
        "q": "How to make a scanned PDF searchable for free?",
        "a": "Upload your scanned PDF, select the language, and click OCR PDF to download a searchable PDF."
      },
      {
        "q": "Are my files saved on any server?",
        "a": "No files are saved on any server. All operations run in your browser and only you can save the result in your browser."
      }
    ],
    related: ["pdf-to-word", "compress-pdf", "pdf-to-jpg", "split-pdf"],
    learn:
      "OCR turns image-only scans into searchable PDFs so you can find and copy text anytime.",
  },
];

export const toolsBySlug = new Map(tools.map((tool) => [tool.slug, tool]));

export const getTool = (slug: string) => toolsBySlug.get(slug);

export const popularTools = tools.filter((tool) => tool.popular);

export const liveTools = tools.filter((tool) => tool.status === "live");

/** The four tools people reach for most, surfaced at the top of the tools page. */
export const mostUsedSlugs = ["jpg-to-pdf", "compress-pdf", "pdf-to-word", "pdf-to-jpg"] as const;

export const mostUsedTools = mostUsedSlugs
  .map((slug) => toolsBySlug.get(slug))
  .filter((tool): tool is ToolDefinition => Boolean(tool));

/** Image → PDF tools get the interactive thumbnail workspace. */
export const isImageWorkspace = (tool: ToolDefinition) => tool.operation === "imagesToPdf";

export const categories: ToolCategory[] = [
  "Convert PDF",
  "Images to PDF",
  "Organize PDF",
  "Optimize PDF",
  "Edit PDF",
  "Security",
  "Documents to PDF",
];

export const toolsByCategory = categories.map((category) => ({
  category,
  items: tools.filter((tool) => tool.category === category),
}));
