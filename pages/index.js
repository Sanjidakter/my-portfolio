import Head from "next/head";
import {
  AiFillTwitterCircle,
  AiFillLinkedin,
  AiFillMail,
  AiFillGithub,
} from "react-icons/ai";
import { BsFillMoonStarsFill } from "react-icons/bs";
import { useState } from "react";
import sanjida from "../public/sanjida.png";
import code from "../public/code.png";
import design from "../public/design.png";
import consulting from "../public/consulting.png";
import Image from "next/image";
const projects = [
  {
    title: "Fair-Heart",
    subtitle: "Gender bias in heart disease prediction",
    link: "https://github.com/Sanjidakter/Fair-Heart",
    points: [
      "Audited a heart disease prediction model for fairness between women and men.",
      "Found that the model reached 87% accuracy but missed 10.4% more heart disease cases in women.",
      "Used SHAP and model coefficients to explain why.",
      "Applied fairness methods with Fairlearn and cut the gap to 4.2%, at a cost of 4 points of accuracy.",
    ],
    tags: ["Python", "scikit-learn", "SHAP", "Fairlearn"],
  },
  {
    title: "The Birds",
    subtitle: "Bird species image classification",
    link: "https://github.com/Sanjidakter/the-birds",
    points: [
      "Built image classifiers for bird species using EfficientNet and VGG11.",
      "Compared model performance and tested different data augmentation strategies.",
      "Used Grad-CAM to show which image regions drove predictions for the best and worst classes.",
    ],
    tags: ["Python", "PyTorch", "CNNs", "Grad-CAM"],
  },
];

const webProjects = [
  { name: "Toy Store", link: "https://toy-store-learn.web.app/" },
  { name: "Chef Recipe Book", link: "https://chef-recipe-book-ffb0b.web.app" },
  { name: "GIOIA", link: "https://sanjidakter.github.io/GIOIA/" },
  { name: "Netlify web app", link: "https://peppy-granita-c99b8c.netlify.app" },
];

export default function Home() {
  // State variables for the form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Handle form submission logic here
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);
    // Reset form fields
    setName("");
    setEmail("");
    setMessage("");
  };

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <Head>
        <title>Portfolio by Sanjida</title>
        <meta
          name="description"
          content="Portfolio of Sanjida Akter, MSc Data Science student at the IT University of Copenhagen."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className=" bg-white px-10 dark:bg-gray-900 md:px-20 lg:px-40">
        <section className="min-h-screen">
          <nav className="py-10 mb-12 flex justify-between dark:text-white">
            <h1 className="font-burtons text-xl">developedbySanji</h1>
            <ul className="flex items-center">
              <li>
                <BsFillMoonStarsFill
                  onClick={() => setDarkMode(!darkMode)}
                  className=" cursor-pointer text-2xl"
                />
              </li>
              <li>
                <a
                  className="bg-gradient-to-r from-cyan-500 text- to-teal-500 text-white px-4 py-2 border-none rounded-md ml-8"
                  href="https://drive.google.com/file/d/1d6VAHDzTXMFKN6_7josoLMaHFWiccZFM/view?usp=sharing"
                >
                  Resume
                </a>
              </li>
            </ul>
          </nav>
          <div className="text-center p-10 py-10">
            <h2 className="text-5xl py-2 text-teal-600 font-medium dark:text-teal-400 md:text-6xl">
              Sanjida Akter
            </h2>
            <h3 className="text-2xl py-2 dark:text-white md:text-3xl">
              MSc Data Science Student at ITU
            </h3>
            <p className="text-md py-5 leading-8 text-gray-800 dark:text-gray-200 max-w-xl mx-auto md:text-xl">
              I enjoy preparing, cleaning and checking data until I can trust
              it. I like to understand why a model behaves the way it does. I
              use AI tools in my daily work, and I always review and test what
              they produce.
            </p>
            <div className="text-5xl flex justify-center gap-16 py-3 text-gray-600 dark:text-gray-400">
              <a href="mailto:sanjidakter2304@gmail.com">
                <AiFillMail />
              </a>

              <a href="https://www.linkedin.com/in/sanjida-akter-594520217/">
                <AiFillLinkedin />
              </a>

              <a href="https://github.com/Sanjidakter">
                <AiFillGithub />
              </a>
            </div>
            <div className="mx-auto bg-gradient-to-b from-teal-500 rounded-full w-80 h-80 relative overflow-hidden mt-20 md:h-96 md:w-96">
              <Image src={sanjida} alt="Sanjida Akter" layout="fill" objectFit="cover" />
            </div>
          </div>
        </section>

        <section className="py-10">
          <div>
            <h3 className="text-3xl py-1 dark:text-white ">Projects</h3>
            <p className="text-md py-2 leading-8 text-gray-800 dark:text-gray-200">
              I am an MSc Data Science student at the IT University of
              Copenhagen. In my projects, I work with real datasets, check
              results carefully and explain
              <span className="text-teal-500"> why </span>
              a model behaves the way it does.
            </p>
          </div>
          <div className="flex flex-col gap-10 py-10 lg:flex-row">
            {projects.map((project) => (
              <div
                key={project.title}
                className="flex-1 shadow-lg p-8 rounded-xl dark:bg-white flex flex-col"
              >
                <h4 className="text-2xl font-medium text-teal-600">
                  {project.title}
                </h4>
                <p className="text-gray-600 pb-4">{project.subtitle}</p>
                <ul className="list-disc pl-5 space-y-2 text-gray-800 leading-7">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-teal-50 text-teal-700 text-sm px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-6 inline-flex items-center gap-2 text-teal-600 font-medium"
                >
                  <AiFillGithub className="text-xl" /> View code on GitHub
                </a>
              </div>
            ))}
          </div>
          <div className="pt-4">
            <h4 className="text-xl py-1 dark:text-white">Earlier web projects</h4>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 py-2">
              {webProjects.map((web) => (
                <li key={web.link}>
                  <a
                    href={web.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 dark:text-teal-400 underline"
                  >
                    {web.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <div>
            <h3 className="text-3xl py-1 dark:text-white ">Technical Skills</h3>
            <p className="text-md py-2 leading-8 text-gray-800 dark:text-gray-200">
              I started with web development and moved into data science. Today
              I work mostly with Python, SQL and Excel to prepare and analyse
              data, and with machine learning tools to build and explain models.
              I am always happy to learn a new tool when a problem needs it.
            </p>
          </div>
          <div className="lg:flex gap-10">
            <div className="text-center shadow-lg p-10 rounded-xl my-10 dark:bg-white flex-1">
              <Image src={code} alt="" width={100} height={100} />
              <h3 className="text-lg font-medium pt-8 pb-2">Data &amp; Analysis</h3>
              <p className="py-2">Preparing, cleaning and checking data so the results can be trusted.</p>
              <h4 className="py-4 text-teal-600">Tools I Use</h4>
              <p className="text-gray-800 py-1">Python (pandas, NumPy)</p>
              <p className="text-gray-800 py-1">SQL (HackerRank certified)</p>
              <p className="text-gray-800 py-1">Excel</p>
              <p className="text-gray-800 py-1">Data cleaning &amp; validation</p>
            </div>
            <div className="text-center shadow-lg p-10 rounded-xl my-10 dark:bg-white flex-1">
              <Image src={design} alt="" width={100} height={100} />
              <h3 className="text-lg font-medium pt-8 pb-2">Machine Learning</h3>
              <p className="py-2">Building models and explaining what drives their predictions.</p>
              <h4 className="py-4 text-teal-600">Libraries I Use</h4>
              <p className="text-gray-800 py-1">scikit-learn</p>
              <p className="text-gray-800 py-1">PyTorch</p>
              <p className="text-gray-800 py-1">SHAP &amp; Fairlearn</p>
              <p className="text-gray-800 py-1">Grad-CAM</p>
            </div>
            <div className="text-center shadow-lg p-10 rounded-xl my-10 dark:bg-white flex-1">
              <Image src={consulting} alt="" width={100} height={100} />
              <h3 className="text-lg font-medium pt-8 pb-2">Visualization &amp; Workflow</h3>
              <p className="py-2">Sharing results clearly and keeping my work organised.</p>
              <h4 className="py-4 text-teal-600">Tools I Use</h4>
              <p className="text-gray-800 py-1">matplotlib &amp; seaborn</p>
              <p className="text-gray-800 py-1">Jupyter Notebook</p>
              <p className="text-gray-800 py-1">Git &amp; GitHub</p>
              <p className="text-gray-800 py-1">VS Code</p>
            </div>
          </div>
        </section>
        <section>
          <div className="mt-10">
            <h3 className="text-3xl py-1 dark:text-white">Contact Me</h3>
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="mb-4">
                <label
                  htmlFor="name"
                  className="block mb-2 text-gray-800 dark:text-gray-200"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-teal-500"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block mb-2 text-gray-800 dark:text-gray-200"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-teal-500"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="message"
                  className="block mb-2 text-gray-800 dark:text-gray-200"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-teal-500"
                  rows={4}
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-teal-500 text-white px-4 py-2 rounded-md"
              >
                Submit
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
