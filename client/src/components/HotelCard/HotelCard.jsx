import React from "react";
import { Link } from "react-router-dom";
import { IoLocationOutline } from "react-icons/io5";
import { FaStar } from "react-icons/fa";  

const HotelCard = ({ room }) => {
  const ratingStars = 4;
  return (
    <div className="bg-slate-800 rounded-lg shadow-md overflow-hidden transition hover:shadow-xl duration-300 max-w-xs w-full">
      <Link to={`/hotels/${room._id}`} onClick={() => scrollTo(0, 0)}>
        <img
        loading="lazy"
          src={room.images[0]}
          alt={room.type}
          className="w-full h-48 object-cover rounded-t-lg"
        />
      </Link>

      <div className="p-4 outfit">
        <div className="flex justify-between items-center">
          {/* Hotel Name */}
          <h3 className="text-xl font-semibold text-slate-100">{room.hotel.name}</h3>
          
          {/* Ratings */}
          <div className="flex items-center gap-1 text-yellow-400 text-sm">
            {[...Array(5)].map((_, index) => (
              <FaStar key={index} className={index < ratingStars ? "text-yellow-400" : "text-slate-500"} />
            ))}
          </div>
          <span className="text-sm text-slate-400">(4.5)</span>
        </div>

        {/* Location */}
        <div className="flex gap-1 items-center text-sm text-slate-400 mt-2">
          <IoLocationOutline className="w-5 h-5 text-slate-100" />
          <p>{room.hotel.address}</p>
        </div>

        {/* Price and Booking Button */}
        <div className="flex items-center justify-between mt-4 outfit">
          <p className="text-lg font-semibold text-slate-100">
            ${room.pricePerNight}{" "}
            <span className="text-lg font-normal text-slate-400">/ night</span>
          </p>

          <Link
            to={`/hotels/${room._id}`}
            className="bg-slate-100 text-slate-900 px-4 py-2 text-sm rounded-lg hover:bg-slate-200 transition duration-300"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
