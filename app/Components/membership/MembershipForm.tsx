"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MembershipForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    companyName: "",
    sector: "",
    fullName: "",
    email: "",
    phone: "",
    membershipType: "standard"
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="max-w-2xl mx-auto py-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-[#1B4332] mb-4">
          Demande d&apos;adhésion
        </h1>
        <p className="text-gray-600">
          Rejoignez notre réseau d&apos;entreprises influentes
        </p>
      </motion.div>

      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          {[1, 2, 3, 4].map((num) => (
            <div key={num} className="flex items-center">
              <div
                className={`w-10 h-10 flex items-center justify-center font-semibold transition-all duration-300 ${
                  step >= num
                    ? "bg-[#1B4332] text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {num}
              </div>
              {num < 4 && (
                <div
                  className={`w-full h-1 mx-2 transition-all duration-300 ${
                    step > num ? "bg-[#1B4332]" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Entreprise</span>
          <span>Contact</span>
          <span>Choix</span>
          <span>Confirmation</span>
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white shadow-lg border border-gray-100 p-8 md:p-12">
        <AnimatePresence mode="wait">
          {/* STEP 1 */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-[#1B4332] mb-6">
                Informations sur l&apos;entreprise
              </h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom de l&apos;entreprise *
                </label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => updateFormData("companyName", e.target.value)}
                  placeholder="Entrez le nom de votre entreprise"
                  className="w-full p-4 border border-gray-300 focus:ring-2 focus:ring-[#1B4332] focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Secteur d&apos;activité *
                </label>
                <select
                  value={formData.sector}
                  onChange={(e) => updateFormData("sector", e.target.value)}
                  className="w-full p-4 border border-gray-300 focus:ring-2 focus:ring-[#1B4332] focus:border-transparent transition-all duration-200"
                >
                  <option value="">Sélectionnez un secteur</option>
                  <option value="import-export">Import / Export</option>
                  <option value="industrie">Industrie</option>
                  <option value="technologie">Technologie</option>
                  <option value="finance">Finance</option>
                  <option value="agriculture">Agriculture</option>
                  <option value="tourisme">Tourisme</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <button
                onClick={nextStep}
                disabled={!formData.companyName || !formData.sector}
                className="w-full bg-[#1B4332] text-white p-4 font-semibold hover:bg-[#1B4332]/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Suivant
              </button>
            </motion.div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-[#1B4332] mb-6">
                Coordonnées du contact
              </h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => updateFormData("fullName", e.target.value)}
                  placeholder="Votre nom complet"
                  className="w-full p-4 border border-gray-300 focus:ring-2 focus:ring-[#1B4332] focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email professionnel *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                  placeholder="votre.email@entreprise.com"
                  className="w-full p-4 border border-gray-300 focus:ring-2 focus:ring-[#1B4332] focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateFormData("phone", e.target.value)}
                  placeholder="+212 XXX XXX XXX"
                  className="w-full p-4 border border-gray-300 focus:ring-2 focus:ring-[#1B4332] focus:border-transparent transition-all duration-200"
                />
              </div>

              <div className="flex gap-4">
                <button
                  onClick={prevStep}
                  className="flex-1 border-2 border-gray-300 text-gray-700 p-4 font-semibold hover:bg-gray-50 transition-all duration-300"
                >
                  Précédent
                </button>
                <button
                  onClick={nextStep}
                  disabled={!formData.fullName || !formData.email}
                  className="flex-1 bg-[#1B4332] text-white p-4 font-semibold hover:bg-[#1B4332]/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Suivant
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-[#1B4332] mb-6">
                Choix de l&apos;adhésion
              </h2>
              
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Type d&apos;adhésion souhaitée *
                </label>
                
                <div className="space-y-3">
                  <label className="flex items-center p-4 border-2 border-gray-200 cursor-pointer hover:border-[#1B4332] transition-all duration-200">
                    <input
                      type="radio"
                      name="membershipType"
                      value="standard"
                      checked={formData.membershipType === "standard"}
                      onChange={(e) => updateFormData("membershipType", e.target.value)}
                      className="mr-3"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-[#1B4332]">Standard</div>
                      <div className="text-sm text-gray-600">Accès aux événements et networking</div>
                    </div>
                  </label>
                  
                  <label className="flex items-center p-4 border-2 border-gray-200 cursor-pointer hover:border-[#C1121F] transition-all duration-200">
                    <input
                      type="radio"
                      name="membershipType"
                      value="premium"
                      checked={formData.membershipType === "premium"}
                      onChange={(e) => updateFormData("membershipType", e.target.value)}
                      className="mr-3"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-[#C1121F]">Premium</div>
                      <div className="text-sm text-gray-600">Accès complet + support personnalisé</div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={prevStep}
                  className="flex-1 border-2 border-gray-300 text-gray-700 p-4 font-semibold hover:bg-gray-50 transition-all duration-300"
                >
                  Précédent
                </button>
                <button
                  onClick={nextStep}
                  className="flex-1 bg-[#1B4332] text-white p-4 font-semibold hover:bg-[#1B4332]/90 transition-all duration-300"
                >
                  Suivant
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="text-center space-y-6"
            >
              <div className="w-12 h-12 bg-[#1B4332] text-white flex items-center justify-center text-lg font-bold">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              <h2 className="text-2xl font-bold text-[#1B4332] mb-4">
                Merci pour votre demande !
              </h2>
              
              <p className="text-gray-600 mb-8">
                Votre demande d&apos;adhésion a été soumise avec succès. 
                Notre équipe vous contactera sous 48h pour finaliser votre inscription.
              </p>

              <div className="bg-gray-50 p-6 text-left mb-8">
                <h3 className="font-semibold text-[#1B4332] mb-4">Récapitulatif de votre demande :</h3>
                <div className="space-y-2 text-sm">
                  <div><span className="font-medium">Entreprise :</span> {formData.companyName}</div>
                  <div><span className="font-medium">Secteur :</span> {formData.sector}</div>
                  <div><span className="font-medium">Contact :</span> {formData.fullName}</div>
                  <div><span className="font-medium">Email :</span> {formData.email}</div>
                  <div><span className="font-medium">Type d&apos;adhésion :</span> {formData.membershipType}</div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 p-4 font-semibold hover:bg-gray-50 transition-all duration-300"
                >
                  Modifier
                </button>
                <button className="flex-1 bg-[#C1121F] text-white p-4 font-semibold hover:bg-[#C1121F]/90 transition-all duration-300">
                  Soumettre la demande
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
