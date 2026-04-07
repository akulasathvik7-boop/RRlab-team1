import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';

export const GrievanceContext = createContext();

export const GrievanceProvider = ({ children }) => {
  const [grievances, setGrievances] = useState([]);
  const { user } = useContext(AuthContext);

  const fetchGrievances = useCallback(async () => {
    if (!user) return;
    try {
      let res;
      if (user.role === 'Admin') {
        res = await axios.get('/api/complaints');
      } else {
        res = await axios.get('/api/complaints/my');
      }
      setGrievances(res.data);
    } catch (error) {
      console.error('Error fetching grievances:', error);
    }
  }, [user]);

  useEffect(() => {
    fetchGrievances();
  }, [fetchGrievances]);

  const addGrievance = async (grievance) => {
    try {
      const res = await axios.post('/api/complaints', grievance);
      setGrievances((prev) => [res.data, ...prev]);
    } catch (error) {
      console.error('Error submitting grievance:', error);
    }
  };

  const updateGrievanceStatus = async (id, newStatus) => {
    try {
      const res = await axios.put(`/api/complaints/${id}/status`, { status: newStatus });
      setGrievances((prev) => 
        prev.map(g => g._id === id ? res.data : g)
      );
    } catch (error) {
      console.error('Error updating grievance status:', error);
    }
  };

  return (
    <GrievanceContext.Provider value={{ grievances, addGrievance, updateGrievanceStatus, refreshGrievances: fetchGrievances }}>
      {children}
    </GrievanceContext.Provider>
  );
};
