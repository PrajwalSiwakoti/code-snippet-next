'use client';
import type { Snippet } from "@/generated/prisma";
import { Editor } from "@monaco-editor/react";
import { useState } from "react";

//import * as actions from "@/actions";
import { updateSnippet } from "@/actions";

interface SnippetEditFormProps {
    snippet: Snippet
}

export default function SnippetEditForm({ snippet }: SnippetEditFormProps) {
    const [code, setCode] = useState(snippet.code);

    const handleEditorChange = (value:string = "") => {
        setCode(value);
    }

    const updateSnippetAction = updateSnippet.bind(null, snippet.id, code);

    return (
        <div>
            <Editor
                height="40vh"
                theme="vs-dark"
                language="javascript"
                defaultValue={snippet.code}
                options={{minimap: {enabled: false}}}
                onChange={handleEditorChange}
            />
            <form action={updateSnippetAction}>
                <button type="submit" className="p-2 border rounded">Save</button>
            </form>
        </div>
    );
}