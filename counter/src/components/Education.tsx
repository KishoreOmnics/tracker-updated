import Navbar from "./Navbar";
import EducationInfo from "../Data/EducationInfo";
import Accordion from "./Accordian";
import { useState } from "react";
import { Helmet } from "react-helmet";

const Education = () => {
  const [currId, setcurId] = useState<number | null>(null);

  function toggle(id: number) {
    setcurId((prevId) => (prevId === id ? null : id));
  }

  return (
    <div>
      <Helmet>
        <title>Education</title>
        <meta name="description" content="Explore till end" />
      </Helmet>
      <Navbar />
      <div className="max-w-3xl mx-auto p-6 education">
        <h1 className="text-3xl font-bold font-serif text-center mb-8">
          Financial Education
        </h1>
        {EducationInfo.map((section) => (
          <div key={section.section} className="mb-8">
            <h2 className="text-xl mb-4 pb-1 font-bold font-serif text-amber-600">
              {section.section}
            </h2>
            {section.topics.map((topic) => (
              <Accordion
                key={topic.id}
                topic={topic}
                open={currId === Number(topic.id)}
                setOpen={() => toggle(topic.id)}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
