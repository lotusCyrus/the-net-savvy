'use client';
import React, { useState } from 'react';

interface ProgramSkills {
  [key: string]: string[];
}

const TrainingPage = () => {
  const programs = [
    'Career Acceleration Program',
    'Virtual Support (Industrial & Academic)',
    'After-school-Program'
  ];

  const skillsByProgram: ProgramSkills = {
    'Career Acceleration Program': [
      'Front end development',
      'Backend Development',
      'Product Design',
      'Data analytics'
    ],
    'Virtual Support (Industrial & Academic)': [
      'Software Development',
      'Product Design',
      'Data Analytics',
      'Machine Learning Projects',
      'Technical Report writing and Research work'
    ],
    'After-school-Program': [
      'Graphics Design',
      'Web Design',
      'Game Development',
      'Robotics'
    ]
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    program: '',
    skill: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
      // Reset skill when program changes
      ...(name === 'program' && { skill: '' })
    }));
  };

  return (
    <div className="container mx-auto px-4 py-24 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-12">Training Registration</h1>
      <div className="max-w-2xl mx-auto bg-white p-10 rounded-lg shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="mb-6">
            <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="border-grey500 shadow appearance-none border rounded w-full py-3 px-4 bg-gray-50 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-[#6C31FF] focus:border-transparent"
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="border-grey500 shadow appearance-none border rounded w-full py-3 px-4 bg-gray-50 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-[#6C31FF] focus:border-transparent"
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="program" className=" block text-gray-700 text-sm font-bold mb-2">
            </label>
            <select
              id="program"
              name="program"
              value={formData.program}
              onChange={handleChange}
              className="border-grey500 shadow appearance-none border rounded w-full py-3 px-4 bg-gray-50 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-[#6C31FF] focus:border-transparent"
              required
            >
              <option value="">Select a program</option>
              {programs.map((program) => (
                <option key={program} value={program}>
                  {program}
                </option>
              ))}
            </select>
          </div>
          {formData.program && (
            <div className="mb-6">
              <label htmlFor="skill" className="block text-gray-700 text-sm font-bold mb-2">
                Select Skill
              </label>
              <select
                id="skill"
                name="skill"
                value={formData.skill}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-3 px-4 bg-gray-50 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-[#6C31FF] focus:border-transparent"
                required
              >
                <option value="">Select a skill</option>
                {skillsByProgram[formData.program]?.map((skill) => (
                  <option key={skill} value={skill}>
                    {skill}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="mb-8">
            <label htmlFor="message" className=" block text-gray-700 text-sm font-bold mb-2">
              Additional Message (Optional)
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="border-grey500 shadow appearance-none border rounded w-full py-3 px-4 bg-gray-50 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-[#6C31FF] focus:border-transparent"
            />
          </div>
          <div className="flex justify-center pb-4">
            <button
              type="submit"
              className="bg-[#6C31FF] hover:bg-[#5626D5] text-white font-bold py-3 px-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C31FF] focus:ring-offset-2 transition duration-150 ease-in-out"
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TrainingPage;