import { useState } from 'react';
import { FaUsers, FaUserCheck, FaDumbbell, FaMoneyBillWave, FaPlus, FaTrash } from 'react-icons/fa';

export default function Admin() {
  const [members, setMembers] = useState([
    { id: 1, name: 'Siddharth R', plan: 'Annual VIP', trainer: 'Karthik Raja', status: 'Active' },
    { id: 2, name: 'Meena Priya', plan: 'Monthly HIIT', trainer: 'Ananya Sharma', status: 'Active' },
    { id: 3, name: 'Gowtham V', plan: 'Quarterly Strength', trainer: 'Vignesh Kumar', status: 'Pending' },
    { id: 4, name: 'Lakshmi N', plan: 'Yoga & Wellness', trainer: 'Pooja Sundaram', status: 'Active' },
  ]);

  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberPlan, setNewMemberPlan] = useState('Monthly HIIT');
  const [newMemberTrainer] = useState('Karthik Raja');

  const addMember = (e) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;
    const newEntry = {
      id: Date.now(),
      name: newMemberName.trim(),
      plan: newMemberPlan,
      trainer: newMemberTrainer,
      status: 'Active',
    };
    setMembers([newEntry, ...members]);
    setNewMemberName('');
  };

  const removeMember = (id) => {
    setMembers(members.filter((m) => m.id !== id));
  };

  return (
    <div className="bg-gray-950 text-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-800 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-red-500">
              Management Portal
            </span>
            <h1 className="text-3xl sm:text-4xl font-black mt-1">Admin Dashboard</h1>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              Live statistics and member roster management for Fitness Mukkiyam.
            </p>
          </div>
          <div className="px-4 py-2 bg-red-600/10 border border-red-500/30 text-red-400 rounded-lg text-xs font-semibold self-start sm:self-auto">
            System Online • Gym Session 1
          </div>
        </div>

        {/* Quick Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase">Total Members</p>
              <h3 className="text-3xl font-black text-white mt-1">1,540</h3>
              <p className="text-xs text-green-400 mt-1">↑ 12% this month</p>
            </div>
            <div className="p-4 bg-red-600/20 text-red-500 rounded-xl text-2xl">
              <FaUsers />
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase">Active Today</p>
              <h3 className="text-3xl font-black text-white mt-1">218</h3>
              <p className="text-xs text-gray-400 mt-1">Peak hour: 6:00 PM</p>
            </div>
            <div className="p-4 bg-green-600/20 text-green-400 rounded-xl text-2xl">
              <FaUserCheck />
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase">Active Coaches</p>
              <h3 className="text-3xl font-black text-white mt-1">24</h3>
              <p className="text-xs text-gray-400 mt-1">All batches covered</p>
            </div>
            <div className="p-4 bg-yellow-600/20 text-yellow-400 rounded-xl text-2xl">
              <FaDumbbell />
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase">Monthly Revenue</p>
              <h3 className="text-3xl font-black text-white mt-1">₹4.8L</h3>
              <p className="text-xs text-green-400 mt-1">On target</p>
            </div>
            <div className="p-4 bg-purple-600/20 text-purple-400 rounded-xl text-2xl">
              <FaMoneyBillWave />
            </div>
          </div>
        </div>

        {/* Member Management Roster */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="text-xl font-bold text-white">Member Directory</h2>
            <form onSubmit={addMember} className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                placeholder="New Member Name"
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                className="px-3 py-2 bg-gray-950 text-white rounded-lg border border-gray-700 text-sm focus:outline-none focus:border-red-500"
              />
              <select
                value={newMemberPlan}
                onChange={(e) => setNewMemberPlan(e.target.value)}
                className="px-3 py-2 bg-gray-950 text-white rounded-lg border border-gray-700 text-sm focus:outline-none focus:border-red-500"
              >
                <option value="Monthly HIIT">Monthly HIIT</option>
                <option value="Quarterly Strength">Quarterly Strength</option>
                <option value="Annual VIP">Annual VIP</option>
                <option value="Yoga & Wellness">Yoga & Wellness</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                <FaPlus />
                <span>Add Member</span>
              </button>
            </form>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-300">
              <thead className="bg-gray-950 text-gray-400 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th className="py-3 px-4">Member</th>
                  <th className="py-3 px-4">Plan</th>
                  <th className="py-3 px-4">Assigned Trainer</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {members.map((m) => (
                  <tr key={m.id} className="hover:bg-gray-800/50 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-white">{m.name}</td>
                    <td className="py-3.5 px-4">{m.plan}</td>
                    <td className="py-3.5 px-4 text-gray-400">{m.trainer}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-1 text-xs rounded-full font-bold ${
                          m.status === 'Active'
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                            : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                        }`}
                      >
                        {m.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => removeMember(m.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        title="Delete member"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

