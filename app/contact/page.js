
"use client";

import { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
} from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {

  // Form states
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);


  // Update form fields
  function handleChange(e) {

    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSuccess(false);
  }


  // Validate form
  function validateForm() {

    const newErrors = {};

    if (form.name.trim().length < 3) {
      newErrors.name =
        "Le nom doit contenir au moins 3 caractères.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email.trim())) {
      newErrors.email =
        "Veuillez saisir une adresse e-mail valide.";
    }

    if (!form.subject) {
      newErrors.subject =
        "Veuillez choisir un sujet.";
    }

    if (form.message.trim().length < 10) {
      newErrors.message =
        "Le message doit contenir au moins 10 caractères.";
    }

    return newErrors;
  }


  // Submit form
  function handleSubmit(e) {

    e.preventDefault();

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSuccess(false);
      return;
    }

    // Simulated submission
    setSuccess(true);

    // Reset the form
    setForm(initialForm);
  }


  // Common input design
  const inputClass =
    "w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const errorClass =
    "text-sm text-red-600 mt-2";


  return (
    <div>

      {/* SECTION 1 : Page banner */}

      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">

        <div className="max-w-7xl mx-auto px-4 py-14 md:py-20 text-center">

          <Mail
            size={42}
            className="mx-auto text-blue-400 mb-5"
          />

          <h1 className="text-4xl md:text-5xl font-bold">
            Contactez-nous
          </h1>

          <p className="text-gray-300 mt-4 max-w-xl mx-auto">
            Vous avez une question sur nos produits ?
            Notre équipe est à votre écoute.
          </p>

        </div>

      </section>


      {/* SECTION 2 : Contact */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">


          {/* Contact information */}

          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">

            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Nos coordonnées
            </h2>

            <div className="space-y-6">

              {/* Address */}

              <div className="flex items-start gap-4">

                <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
                  <MapPin size={24} />
                </div>

                <div>

                  <h3 className="font-bold text-slate-900">
                    Adresse
                  </h3>

                  <p className="text-gray-500 mt-1">
                    Tunis, Tunisie
                  </p>

                </div>

              </div>


              {/* Email */}

              <div className="flex items-start gap-4">

                <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
                  <Mail size={24} />
                </div>

                <div className="min-w-0">

                  <h3 className="font-bold text-slate-900">
                    E-mail
                  </h3>

                  <p className="text-gray-500 mt-1 break-all">
                    rayen.mansouri@issatm.ucar.tn
                  </p>

                </div>

              </div>


              {/* Telephone */}

              <div className="flex items-start gap-4">

                <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
                  <Phone size={24} />
                </div>

                <div>

                  <h3 className="font-bold text-slate-900">
                    Téléphone
                  </h3>

                  <p className="text-gray-500 mt-1">
                    +216 92 794 644
                  </p>

                </div>

              </div>


              {/* Opening hours */}

              <div className="flex items-start gap-4">

                <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
                  <Clock size={24} />
                </div>

                <div>

                  <h3 className="font-bold text-slate-900">
                    Horaires
                  </h3>

                  <p className="text-gray-500 mt-1">
                    Lundi - Samedi
                  </p>

                  <p className="text-gray-500">
                    09h00 - 18h00
                  </p>

                </div>

              </div>

            </div>


            <div className="bg-blue-50 text-blue-700 rounded-xl p-4 mt-8 text-sm">

              TechShop est un projet académique
              réalisé avec Next.js et Tailwind CSS.

            </div>

          </div>


          {/* Contact form */}

          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">

            <h2 className="text-2xl font-bold text-slate-900">
              Envoyez-nous un message
            </h2>

            <p className="text-gray-500 mt-2 mb-8">
              Remplissez le formulaire ci-dessous.
            </p>


            {/* Success message */}

            {success && (

              <div
                role="status"
                className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 mb-6"
              >

                <CheckCircle size={25} className="shrink-0" />

                <div>

                  <p className="font-bold">
                    Message validé avec succès !
                  </p>

                  <p className="text-sm mt-1">
                    Ceci est une simulation d'envoi.
                  </p>

                </div>

              </div>

            )}


            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6"
            >

              {/* Name and email */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


                {/* Name */}

                <div>

                  <label
                    htmlFor="name"
                    className="block font-medium text-slate-700 mb-2"
                  >
                    Nom complet *
                  </label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Votre nom"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(errors.name)}
                    className={inputClass}
                  />

                  {errors.name && (
                    <p role="alert" className={errorClass}>
                      {errors.name}
                    </p>
                  )}

                </div>


                {/* Email */}

                <div>

                  <label
                    htmlFor="email"
                    className="block font-medium text-slate-700 mb-2"
                  >
                    Adresse e-mail *
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="exemple@email.com"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    className={inputClass}
                  />

                  {errors.email && (
                    <p role="alert" className={errorClass}>
                      {errors.email}
                    </p>
                  )}

                </div>

              </div>


              {/* Subject */}

              <div>

                <label
                  htmlFor="subject"
                  className="block font-medium text-slate-700 mb-2"
                >
                  Sujet *
                </label>

                <select
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  aria-invalid={Boolean(errors.subject)}
                  className={`${inputClass} bg-white`}
                >

                  <option value="">
                    Choisir un sujet
                  </option>

                  <option value="produit">
                    Information sur un produit
                  </option>

                  <option value="commande">
                    Commande
                  </option>

                  <option value="assistance">
                    Assistance technique
                  </option>

                  <option value="autre">
                    Autre
                  </option>

                </select>

                {errors.subject && (
                  <p role="alert" className={errorClass}>
                    {errors.subject}
                  </p>
                )}

              </div>


              {/* Message */}

              <div>

                <label
                  htmlFor="message"
                  className="block font-medium text-slate-700 mb-2"
                >
                  Message *
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Écrivez votre message..."
                  required
                  maxLength={500}
                  aria-invalid={Boolean(errors.message)}
                  className={`${inputClass} resize-y`}
                />

                <div className="flex justify-end mt-1">

                  <span className="text-xs text-gray-500">
                    {form.message.length} / 500
                  </span>

                </div>

                {errors.message && (
                  <p role="alert" className={errorClass}>
                    {errors.message}
                  </p>
                )}

              </div>


              {/* Submit button */}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-4 rounded-xl transition-colors"
              >

                <Send size={20} />

                Envoyer le message

              </button>

              <p className="text-xs text-gray-500 text-center">
                * Champs obligatoires — Formulaire de démonstration.
              </p>

            </form>

          </div>

        </div>

      </section>

    </div>
  );
}
