import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CarouselSlider from './components/CarouselSlider';
import Login from './components/Login';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import ProjectDetail from './components/ProjectDetail';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <div>
      <Navbar />
      <div className="container mt-4 mb-5">
        <CarouselSlider />
        <Routes>
          <Route path="/" element={<Navigate to="/projects" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/projects" element={
            <ProtectedRoute><ProjectList /></ProtectedRoute>
          } />
          <Route path="/projects/new" element={
            <ProtectedRoute><ProjectForm /></ProtectedRoute>
          } />
          <Route path="/projects/:id" element={
            <ProtectedRoute><ProjectDetail /></ProtectedRoute>
          } />
          <Route path="/projects/:id/edit" element={
            <ProtectedRoute><ProjectForm editMode /></ProtectedRoute>
          } />
          <Route path="*" element={<div className="text-center mt-5">Página no encontrada</div>} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
