'use client'

import { Phone, MapPin, Mail } from "lucide-react"
import { restaurantHours } from "@/lib/restaurant-config"

// Display hours for contact popup (shows 11 PM closing time)
const displayHours = [
  { day: "Sunday", open: "11:00 AM", close: "11:00 PM", isOpen: true },
  { day: "Monday", open: "11:00 AM", close: "11:00 PM", isOpen: true },
  { day: "Tuesday", open: "11:00 AM", close: "11:00 PM", isOpen: true },
  { day: "Wednesday", open: "11:00 AM", close: "11:00 PM", isOpen: true },
  { day: "Thursday", open: "11:00 AM", close: "11:00 PM", isOpen: true },
  { day: "Friday", open: "11:00 AM", close: "11:00 PM", isOpen: true },
  { day: "Saturday", open: "11:00 AM", close: "11:00 PM", isOpen: true },
]

interface PopupModalProps {
  type: 'hours' | 'contact'
  isOpen: boolean
  onClose: () => void
}

export default function PopupModal({ type, isOpen, onClose }: PopupModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        {type === 'hours' ? (
          <>
            <div className="bg-gradient-to-r text-black p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <h2 className="text-2xl font-bold text-black ml-[90px]">
                    Restaurant Hours
                  </h2>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="">
                {displayHours.map(({ day, open, close, isOpen }) => (
                  <div key={day} className="flex justify-between items-center py-2 border-b last:border-b-0 border-gray-100 w-full">
                    <span className="font-semibold text-gray-800">{day}</span>
                    {!isOpen ? (
                      <span className="text-red-600 font-semibold">Closed</span>
                    ) : (
                      <span className="text-gray-600 w-40 sm:w-auto text-right whitespace-nowrap tabular-nums">{open} - {close}</span>
                    )}
                  </div>
                ))}
              </div>

              <button
                onClick={onClose}
                className="mt-6 w-full py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-semibold transition-colors duration-200"
              >
                Close
              </button>
            </div>
          </>
        ) : (
          <div className="p-8 space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">Contact Us</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="bg-gray-100 p-3 rounded-full flex-shrink-0">
                  <Phone className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Phone</h3>
                  <a
                    href="tel:+13412017090"
                    className="text-gray-600 hover:text-gray-800 transition-colors duration-200"
                  >
                     (341) 201-7090
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-gray-100 p-3 rounded-full flex-shrink-0">
                  <MapPin className="h-6 w-6 text-black" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Address</h3>
                  <a
                    href="https://maps.app.goo.gl/wxnaNKshHaSjgYuv7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-gray-800 transition-colors duration-200"
                  >
                    40986 Fremont Blvd, Fremont, California 94538
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-gray-100 p-3 rounded-full flex-shrink-0">
                  <Mail className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
                  <a
                    href="mailto:onepizzahub@gmail.com"
                    className="text-gray-600 hover:text-gray-800 transition-colors duration-200"
                  >
                    onepizzahub@gmail.com
                  </a>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-gray-200 mt-4">
              <h2 className="text-xl font-bold text-gray-900 mb-2 text-center">Additional information</h2>
              <ul className="text-gray-800 text-base space-y-2 list-disc list-inside">
                <li>10-15 min preparation</li>
                <li>Delivery soon available!(min. $25 order)</li>
                <li>Catering services available</li>
              </ul>
            </div>
            <button
              onClick={onClose}
              className="mt-6 w-full py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-semibold transition-colors duration-200"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
