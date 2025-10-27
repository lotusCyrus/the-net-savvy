import { Dialog, Transition } from "@headlessui/react";
import { LockClosedIcon } from "@heroicons/react/20/solid";
import { Fragment, useState } from "react";
import Image from "next/image";
import { getImagePath } from "../../../lib/utils";

const Enroll = () => {
  let [isOpen, setIsOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState("");
  const [skill, setSkill] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const programSkills = {
    "Career Acceleration Program": [
      "Front end development",
      "Backend Development",
      "Product Design",
      "Data analytics"
    ],
    "Virtual Support (Industrial & Academic)": [
      "Software Development",
      "Product Design",
      "Data Analytics",
      "Machine Learning Projects",
      "Technical Report writing and Research work"
    ],
    "After-school-Program": [
      "Graphics Design",
      "Web Design",
      "Game Development",
      "Robotics"
    ]
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const openModal = () => {
    setIsOpen(true);
  };

  const handleProgramChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedProgram(e.target.value);
    setSkill("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: fullName,
      email,
      program: selectedProgram,
      skill,
      message,
    };
    // TODO: wire to real backend endpoint
    console.log("Enroll submit:", payload);
    closeModal();
  };

  return (
    <>
      <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto  sm:pr-0">
        <div className="hidden lg:block">
          <button
            className="text-[#6C31FF] text-lg font-medium ml-9 py-5 px-16 transition duration-150 ease-in-out leafbutton bg-[#7b53fd]/10 hover:text-white hover:bg-[#7b53fd]"
            onClick={openModal}
          >
            Enroll
          </button>
        </div>
      </div>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <div className="flex min-h-full items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                    <div className="w-full max-w-md space-y-8">
                      <div>
                        <div className="mx-auto relative h-12 w-40">
                          <Image
                            fill
                            className="object-contain"
                            src="/assets/logo/logo.png"
                            alt="Your Company"
                          />
                        </div>
                        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
                          Enroll in a Program
                        </h2>
                      </div>
                      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        <input
                          type="hidden"
                          name="remember"
                          defaultValue="true"
                        />
                        <div className="space-y-4">
                          <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                              Full Name
                            </label>
                            <input
                              id="name"
                              name="name"
                              type="text"
                              required
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              className="mt-1 block w-full rounded-md border border-grey500 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                              placeholder="Your full name"
                            />
                          </div>
                          <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                              Email address
                            </label>
                            <input
                              id="email"
                              name="email"
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="mt-1 block w-full rounded-md border border-grey500 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                              placeholder="Your email"
                            />
                          </div>
                          <div>
                            <label htmlFor="program" className="block text-sm font-medium text-gray-700">
                              Select Program
                            </label>
                            <select
                              id="program"
                              name="program"
                              required
                              value={selectedProgram}
                              onChange={handleProgramChange}
                              className="mt-1 block w-full rounded-md border border-grey500 px-3 py-2 text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                            >
                              <option value="">Choose a program</option>
                              {Object.keys(programSkills).map((program) => (
                                <option key={program} value={program}>
                                  {program}
                                </option>
                              ))}
                            </select>
                          </div>
                          {selectedProgram && (
                            <div>
                              <label htmlFor="skill" className="block text-sm font-medium text-gray-700">
                                Select Skill
                              </label>
                              <select
                                id="skill"
                                name="skill"
                                value={skill}
                                onChange={(e) => setSkill(e.target.value)}
                                required
                                className="mt-1 block w-full rounded-md border border-grey500 px-3 py-2 text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                              >
                                <option value="">Select a skill</option>
                                {programSkills[selectedProgram as keyof typeof programSkills].map((s) => (
                                  <option key={s} value={s}>
                                    {s}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}

                          <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                              Additional Message (Optional)
                            </label>
                            <textarea
                              id="message"
                              name="message"
                              rows={4}
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              className="mt-1 block w-full rounded-md border border-grey500 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                              placeholder="Anything else you'd like us to know"
                            />
                          </div>
                        </div>

                        <div>
                          <button
                            type="submit"
                            className="group relative flex w-full justify-center rounded-md border border-transparent bg-[#7b53fd] py-2 px-4 text-sm font-medium text-white hover:bg-[#6544d7] focus:outline-none focus:ring-2 focus:ring-[#7b53fd] focus:ring-offset-2"
                          >
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                              <LockClosedIcon
                                className="h-5 w-5 text-indigo-500 group-hover:text-indigo-400"
                                aria-hidden="true"
                              />
                            </span>
                            Enroll Now
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-transparent bg-[#7b53fd]/10 px-4 py-2 text-sm font-medium text-[#7b53fd] hover:bg-[#7b53fd]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7b53fd] focus-visible:ring-offset-2"
                      onClick={closeModal}
                    >
                      Close
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};

export default Enroll;
