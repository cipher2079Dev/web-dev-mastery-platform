import React, { useState } from 'react';
import { Controlled as CodeMirror } from 'react-codemirror2';
import 'codemirror/lib/codemirror.css';
import 'codemirror/mode/javascript/javascript';
import 'codemirror/mode/xml/xml';
import 'codemirror/mode/css/css';

const CodeEditor = ({ initialCode, onCodeChange }) => {
    const [code, setCode] = useState(initialCode);

    const handleCodeChange = (editor, data, value) => {
        setCode(value);
        onCodeChange(value);
    };

    return (
        <div className="code-editor">
            <CodeMirror
                value={code}
                options={{
                    lineNumbers: true,
                    mode: 'javascript',
                    theme: 'default',
                    tabSize: 2,
                    lineWrapping: true,
                }}
                onBeforeChange={handleCodeChange}
            />
        </div>
    );
};

export default CodeEditor;