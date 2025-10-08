/* eslint-disable @typescript-eslint/no-explicit-any */
type Props = {
  key: number | undefined;
  topic: any;
  open: boolean;
  setOpen: () => void;
};

const Accordion = ({ topic, open, setOpen }: Props) => {
  return (
    <div className="rounded-lg mb-3 overflow-hidden shadow-sm transition-all duration-300">
      <button
        onClick={setOpen}
        className="w-full text-left p-4 bg-gray-50 hover:bg-gray-200 font-semibold flex justify-between items-center"
      >
        <span>{topic.heading}</span>
        <span>{open ? "-" : "+"}</span>
      </button>

      {open && (
        <div className="bg-white p-4 space-y-2 font-sans transition-all duration-300 ease-in-out">
          <p className="whitespace-pre-line text-lg text-gray-700">
            {topic.content}
          </p>

          {topic.effectiveDate && (
            <p className="text-sm text-gray-500">
              <strong>Effective:</strong> {topic.effectiveDate}
            </p>
          )}

          {topic.status && (
            <p className="text-sm text-gray-500">
              <strong>Status:</strong>
              <span className="text-red-600 font-bold">{topic.status}</span>
            </p>
          )}

          {topic.reference && (
            <a
              href={topic.reference}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 text-sm underline"
            >
              Learn More
            </a>
          )}
        </div>
      )}
    </div>
  );
};

export default Accordion;
