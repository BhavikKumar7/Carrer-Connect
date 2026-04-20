import { useNavigate } from "react-router-dom";
import resumeHero from "../../../assets/resume-formats-hero.avif";

const HeroSection = () => {
  const navigate = useNavigate();

  const handleScrollToJobs = () => {
    const jobsSection = document.getElementById("find-jobs-section");
    if (jobsSection) {
      jobsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="bg-gradient-to-r from-primary to-secondary text-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* ================= LEFT HALF ================= */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 flex flex-col justify-between shadow-xl">

          <div>
            <h1 className="text-3xl lg:text-4xl font-extrabold leading-tight mb-6">
              Create Your Resume <br /> Get Noticed by Recruiters
            </h1>

            <p className="text-lg text-blue-100 mb-8">
              Build a professional resume in minutes and increase your chances
              of getting shortlisted by top recruiters.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="bg-white text-primary font-semibold px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
            >
              Build My Resume
            </button>

            <button
              onClick={handleScrollToJobs}
              className="bg-white text-primary font-semibold px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
            >
              Find Jobs
            </button>
          </div>
        </div>

        {/* ================= RIGHT HALF ================= */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-xl flex flex-col justify-between h-full">

          {/* Top Content */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-extrabold mb-4">
              AI Career Guidance
            </h2>

            <p className="text-base lg:text-lg text-blue-100 mb-6 leading-relaxed">
              Get AI-powered insights, career guidance, and resume improvement
              suggestions to boost your chances of getting hired.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-blue-100">
              <div className="bg-white/10 rounded-lg px-3 py-2">✔ Resume Analysis</div>
              <div className="bg-white/10 rounded-lg px-3 py-2">✔ Skill Gap Insights</div>
              <div className="bg-white/10 rounded-lg px-3 py-2">✔ Job Suggestions</div>
              <div className="bg-white/10 rounded-lg px-3 py-2">✔ ATS Optimization</div>
            </div>
          </div>

          {/* CTA Button (Always Bottom) */}
          <div className="mt-8">
            <button
              onClick={() => navigate("/ai-career-guidance")}
              className="w-full bg-white text-primary font-semibold px-6 py-4 rounded-xl shadow-lg 
                 hover:scale-[1.03] hover:shadow-2xl transition-all duration-200"
            >
              Get AI Career Guidance
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default HeroSection;