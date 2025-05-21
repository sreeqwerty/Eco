import React, { useState } from 'react';
import { Users, Search, ArrowUpRight, ArrowDownRight, Battery, Zap } from 'lucide-react';
import { Employee } from '../types';
import { allEmployees, managers, getEmployeesByManager } from '../data/mockData';

// Mock current user - in a real app, this would come from authentication
const currentUser: Employee = managers[0]; // Using first manager as example

const Team: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Get the appropriate list of employees based on the current user's role
  const getVisibleEmployees = (): Employee[] => {
    if (currentUser.role === 'admin') {
      return allEmployees;
    } else if (currentUser.role === 'manager') {
      return [currentUser, ...getEmployeesByManager(currentUser.id)];
    } else {
      // Employee can only see themselves and their manager
      const manager = managers.find(m => m.id === currentUser.managerId);
      return manager ? [manager, currentUser] : [currentUser];
    }
  };

  const filteredEmployees = getVisibleEmployees().filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 md:p-6 max-w-screen-2xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-6 h-6 text-purple-600" />
            <h1 className="text-2xl font-bold text-gray-800">Team Management</h1>
          </div>
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search team members..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredEmployees.map((employee) => (
          <div
            key={employee.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-3">
              <img
                src={employee.avatar}
                alt={employee.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-gray-100"
              />
              <div className="flex-1">
                <h3 className="font-medium text-gray-800">{employee.name}</h3>
                <p className="text-sm text-gray-500">{employee.department}</p>
                <p className="text-xs text-gray-400">{employee.email}</p>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                employee.role === 'admin' 
                  ? 'bg-purple-100 text-purple-700'
                  : employee.role === 'manager'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {employee.role}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-lg p-2">
                <div className="text-xs text-gray-500 mb-1">Performance</div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-800">{employee.performanceScore}%</span>
                  <span className={`text-xs flex items-center ${
                    employee.performanceScore > 85 ? 'text-emerald-600' : 'text-amber-600'
                  }`}>
                    {employee.performanceScore > 85 ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                  </span>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-2">
                <div className="text-xs text-gray-500 mb-1">Energy Score</div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-800">{employee.energyScore}%</span>
                  <span className={`text-xs flex items-center ${
                    employee.energyScore > 85 ? 'text-emerald-600' : 'text-amber-600'
                  }`}>
                    {employee.energyScore > 85 ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-1.5">
                <Battery className="w-4 h-4 text-blue-500" />
                <span className="text-gray-600">{employee.laptopHours}h/day</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-purple-500" />
                <span className="text-gray-600">{employee.awePoints} pts</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;