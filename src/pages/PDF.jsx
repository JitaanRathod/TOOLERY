import {
    useState
} from "react";

import {
    addFile,
    addHistory,
    downloadBlob
} from "../utils/storage";

import {
    loadScript,
    parsePages
} from "../utils/browser";

import {
    toast
} from "../components/Toast";


export default function PDF() {

    const [mergeFiles, setMergeFiles] =
        useState([]);

    const [splitFile, setSplitFile] =
        useState(null);

    const [pageRange, setPageRange] =
        useState("");

    const [wordFile, setWordFile] =
        useState(null);

    const [protectFile, setProtectFile] =
        useState(null);

    const [password, setPassword] =
        useState("");

    const [busy, setBusy] =
        useState("");


    const merge = async () => {

        if (!mergeFiles.length) {

            toast(
                "Select at least one PDF."
            );

            return;
        }


        setBusy("merge");


        try {

            const PDFLib =
                await loadScript(
                    "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js",
                    "PDFLib"
                );


            const output =
                await PDFLib.PDFDocument.create();


            for (
                const file of mergeFiles
            ) {

                const document =
                    await PDFLib.PDFDocument.load(
                        await file.arrayBuffer()
                    );


                const pages =
                    await output.copyPages(
                        document,
                        document.getPageIndices()
                    );


                pages.forEach(
                    (page) =>
                        output.addPage(page)
                );


                addFile(file);

            }


            const bytes =
                await output.save();


            downloadBlob(

                new Blob(
                    [bytes],
                    {
                        type:
                            "application/pdf"
                    }
                ),

                "toolery-merged.pdf"

            );


            addHistory(
                "Merge PDF"
            );


            toast(
                "PDFs merged successfully."
            );

        } catch (error) {

            console.error(error);

            toast(
                "Merge failed. Check that the PDFs are valid."
            );

        } finally {

            setBusy("");

        }

    };


    const split = async () => {

        if (!splitFile) {

            toast(
                "Select a PDF."
            );

            return;
        }


        const pages =
            parsePages(pageRange);


        if (!pages.length) {

            toast(
                "Enter a valid page range, e.g. 1-3, 5."
            );

            return;
        }


        setBusy("split");


        try {

            const PDFLib =
                await loadScript(
                    "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js",
                    "PDFLib"
                );


            const source =
                await PDFLib.PDFDocument.load(
                    await splitFile.arrayBuffer()
                );


            const output =
                await PDFLib.PDFDocument.create();


            const validPages =
                pages
                    .filter(
                        (page) =>
                            page >= 1 &&
                            page <=
                                source.getPageCount()
                    )
                    .map(
                        (page) =>
                            page - 1
                    );


            if (!validPages.length) {
                throw new Error(
                    "Invalid page numbers."
                );
            }


            const copiedPages =
                await output.copyPages(
                    source,
                    validPages
                );


            copiedPages.forEach(
                (page) =>
                    output.addPage(page)
            );


            const bytes =
                await output.save();


            downloadBlob(

                new Blob(
                    [bytes],
                    {
                        type:
                            "application/pdf"
                    }
                ),

                "toolery-split.pdf"

            );


            addFile(splitFile);

            addHistory(
                "Split PDF"
            );


            toast(
                "PDF split successfully."
            );

        } catch (error) {

            console.error(error);

            toast(
                "Split failed. Check the page numbers and PDF."
            );

        } finally {

            setBusy("");

        }

    };


    const convertToWord = async () => {

        if (!wordFile) {

            toast(
                "Select a PDF."
            );

            return;
        }


        setBusy("word");


        try {

            const pdfjs =
                await import(
                    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs"
                );


            const pdf =
                await pdfjs
                    .getDocument({
                        data:
                            await wordFile.arrayBuffer()
                    })
                    .promise;


            let text = "";


            for (
                let pageNumber = 1;
                pageNumber <= pdf.numPages;
                pageNumber++
            ) {

                const page =
                    await pdf.getPage(
                        pageNumber
                    );


                const content =
                    await page.getTextContent();


                text +=
                    `Page ${pageNumber}\n` +
                    content.items
                        .map(
                            (item) =>
                                item.str
                        )
                        .join(" ") +
                    "\n\n";

            }


            const DOCX =
                await loadScript(
                    "https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js",
                    "docx"
                );


            const paragraphs =
                text
                    .split(/\n+/)
                    .filter(Boolean)
                    .map(
                        (line) =>
                            new DOCX.Paragraph({
                                text: line
                            })
                    );


            const document =
                new DOCX.Document({

                    sections: [

                        {
                            properties: {},
                            children:
                                paragraphs
                        }

                    ]

                });


            const blob =
                await DOCX.Packer.toBlob(
                    document
                );


            const filename =
                wordFile.name.replace(
                    /\.pdf$/i,
                    ""
                ) + ".docx";


            downloadBlob(
                blob,
                filename
            );


            addFile(wordFile);

            addHistory(
                "PDF to Word"
            );


            toast(
                "Editable Word document created."
            );

        } catch (error) {

            console.error(error);

            toast(
                "PDF-to-Word needs a modern browser and a text-based PDF. Scanned PDFs need OCR."
            );

        } finally {

            setBusy("");

        }

    };


    const protectPDF = () => {

        if (!protectFile) {

            toast(
                "Select a PDF."
            );

            return;
        }


        if (!password) {

            toast(
                "Enter a password."
            );

            return;
        }


        toast(
            "Browser-only PDF libraries cannot reliably add password encryption. Use a backend encryption service for real PDF password protection."
        );

    };


    return (

        <main className="container">

            <section className="section">

                <h1>
                    PDF Tools
                </h1>

                <p>
                    Simple tools for working
                    with PDF files.
                </p>


                <div className="grid">


                    {/* Merge */}

                    <div
                        className="form-box"
                        id="merge"
                    >

                        <h2>
                            Merge PDF
                        </h2>

                        <p>
                            Select multiple PDF files.
                        </p>


                        <div className="file-box">

                            <input
                                type="file"
                                multiple
                                accept=".pdf"
                                onChange={(event) =>
                                    setMergeFiles(
                                        [
                                            ...event
                                                .target
                                                .files
                                        ]
                                    )
                                }
                            />

                        </div>


                        <button
                            className="button"
                            disabled={
                                busy === "merge"
                            }
                            onClick={merge}
                        >
                            {busy === "merge"
                                ? "Merging…"
                                : "Merge PDFs"}
                        </button>

                    </div>


                    {/* Split */}

                    <div
                        className="form-box"
                        id="split"
                    >

                        <h2>
                            Split PDF
                        </h2>

                        <p>
                            Upload a PDF and
                            enter the pages.
                        </p>


                        <label>
                            PDF File
                        </label>

                        <input
                            type="file"
                            accept=".pdf"
                            onChange={(event) =>
                                setSplitFile(
                                    event
                                        .target
                                        .files[0]
                                )
                            }
                        />


                        <label>
                            Page Range
                        </label>

                        <input
                            type="text"
                            placeholder="Example: 1-3, 5"
                            value={pageRange}
                            onChange={(event) =>
                                setPageRange(
                                    event.target.value
                                )
                            }
                        />


                        <br />
                        <br />


                        <button
                            className="button"
                            onClick={split}
                        >
                            {busy === "split"
                                ? "Splitting…"
                                : "Split PDF"}
                        </button>

                    </div>


                    {/* Word */}

                    <div
                        className="form-box"
                        id="word"
                    >

                        <h2>
                            PDF to Word
                        </h2>

                        <p>
                            Convert your PDF
                            to an editable
                            Word file.
                        </p>


                        <label>
                            PDF File
                        </label>

                        <input
                            type="file"
                            accept=".pdf"
                            onChange={(event) =>
                                setWordFile(
                                    event
                                        .target
                                        .files[0]
                                )
                            }
                        />


                        <br />
                        <br />


                        <button
                            className="button"
                            onClick={
                                convertToWord
                            }
                        >
                            {busy === "word"
                                ? "Extracting…"
                                : "Convert to Word"}
                        </button>

                    </div>


                    {/* Protect */}

                    <div
                        className="form-box"
                        id="protect"
                    >

                        <h2>
                            Protect PDF
                        </h2>

                        <p>
                            Add a password
                            to your PDF.
                        </p>


                        <label>
                            PDF File
                        </label>

                        <input
                            type="file"
                            accept=".pdf"
                            onChange={(event) =>
                                setProtectFile(
                                    event
                                        .target
                                        .files[0]
                                )
                            }
                        />


                        <label>
                            Password
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(event) =>
                                setPassword(
                                    event.target.value
                                )
                            }
                        />


                        <br />
                        <br />


                        <button
                            className="button"
                            onClick={
                                protectPDF
                            }
                        >
                            Protect PDF
                        </button>

                    </div>

                </div>

            </section>

        </main>

    );
}