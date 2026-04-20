import { useState } from "react";
import Navbar from "../../components/layout/Navbar";
import axios from "axios";
import { BASE_URL, API_PATHS } from "../../utils/apiPaths";

const AICareerGuidance = () => {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];

        if (!selectedFile) return;

        // Check file type
        if (selectedFile.type !== "application/pdf") {
            alert("Only PDF files are allowed");
            e.target.value = ""; // reset input
            setFile(null);
            return;
        }

        // Optional: file size limit (2MB example)
        const maxSize = 2 * 1024 * 1024;
        if (selectedFile.size > maxSize) {
            alert("File size should be less than 2MB");
            e.target.value = "";
            setFile(null);
            return;
        }

        setFile(selectedFile);
    };

    const handleAnalyze = async () => {
        if (!file || loading) return; // 🔥 prevents double click

        try {
            setLoading(true);
            setResult(null); // optional: clear old result

            const formData = new FormData();
            formData.append("resume", file);

            const token = localStorage.getItem("token");

            const response = await axios.post(
                `${BASE_URL}${API_PATHS.AI.ANALYZE_RESUME}`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = response.data.data;

            setResult({
                score: data.score,
                skillsMissing: data.missing_skills,
                suggestions: data.improvements,
                roles: data.recommended_roles,
                summary: data.summary,
            });

        } catch (err) {
            console.error(err);

            const msg =
                err.response?.data?.message ||
                "Failed to analyze resume. Please try again.";

            alert(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Navbar OUTSIDE main container */}
            <Navbar />

            <div className="min-h-screen bg-gray-100 flex justify-center items-start pt-24 px-4">

                <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 max-w-2xl w-full">

                    {/* Heading */}
                    <h1 className="text-2xl sm:text-3xl font-bold mb-3 text-center text-gray-800">
                        AI Resume Analysis
                    </h1>

                    <p className="text-gray-500 text-center mb-6 text-sm sm:text-base">
                        Upload your resume and get instant AI feedback
                    </p>

                    {/* Upload Box */}
                    <div className="mb-4">
                        <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileChange}
                            className="w-full border border-gray-300 p-3 rounded-lg cursor-pointer 
                         focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        {file && (
                            <p className="text-sm text-gray-500 mt-2">
                                Selected: <span className="font-medium">{file.name}</span>
                            </p>
                        )}
                    </div>

                    {/* Button */}
                    <button
                        onClick={handleAnalyze}
                        disabled={!file || loading}
                        className={`w-full py-3 rounded-lg font-semibold transition duration-200
    ${!file || loading
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-primary text-white hover:opacity-90"
                            }`}
                    >
                        {loading ? "Analyzing..." : "Analyze Resume"}
                    </button>

                    {/* Loader */}
                    {loading && (
                        <div className="text-center mt-4">
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto"></div>
                            <p className="text-sm text-gray-500 mt-2">
                                AI is analyzing your resume...
                            </p>
                        </div>
                    )}

                    {result && (
                        <div className="mt-8 space-y-4">

                            {/* Score */}
                            <div className="p-4 bg-green-100 rounded-lg">
                                <h2 className="font-semibold text-gray-800">Resume Score</h2>

                                <div className="w-full bg-gray-300 rounded-full h-3 mt-2">
                                    <div
                                        className="bg-green-600 h-3 rounded-full"
                                        style={{ width: `${result.score}%` }}
                                    ></div>
                                </div>

                                <p className="text-xl font-bold text-green-700 mt-2">
                                    {result.score}/100
                                </p>
                            </div>

                            {result.summary && (
                                <div className="p-4 bg-purple-100 rounded-lg">
                                    <h2 className="font-semibold text-gray-800">AI Summary</h2>
                                    <p className="text-gray-700 mt-1">{result.summary}</p>
                                </div>
                            )}

                            {/* Skill Gaps */}
                            <div className="p-4 bg-red-100 rounded-lg">
                                <h2 className="font-semibold text-gray-800">Skill Gaps</h2>
                                <ul className="list-disc ml-5 text-gray-700">
                                    {result.skillsMissing?.map((skill, i) => (
                                        <li key={i}>{skill}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* Improvements */}
                            <div className="p-4 bg-blue-100 rounded-lg">
                                <h2 className="font-semibold text-gray-800">
                                    Improvement Recommendations
                                </h2>
                                <ul className="list-disc ml-5 text-gray-700">
                                    {result.suggestions?.map((s, i) => (
                                        <li key={i}>{s}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* Roles */}
                            <div className="p-4 bg-yellow-100 rounded-lg">
                                <h2 className="font-semibold text-gray-800">Recommended Roles</h2>

                                <div className="flex flex-wrap gap-2 mt-2">
                                    {result.roles?.map((role, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 bg-yellow-300 text-sm rounded-full"
                                        >
                                            {role}
                                        </span>
                                    ))}
                                </div>
                            </div>

                        </div>
                    )}

                </div>
            </div>
        </>
    );
};

export default AICareerGuidance;