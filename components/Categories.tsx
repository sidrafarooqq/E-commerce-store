import React from "react";

type Category = {
  id: number;
  name: string;
  icon: string; // URL to the icon image
  isActive: boolean;
};

const Categories: React.FC = () => {
  const categories: Category[] = [
    { id: 1, name: "Phones", icon: "/Category-CellPhone.svg", isActive: false },
    { id: 2, name: "Computers", icon: "/Category-Computer.svg", isActive: false },
    { id: 3, name: "SmartWatch", icon: "/Category-SmartWatch.svg", isActive: false },
    { id: 4, name: "Camera", icon: "/Category-Camera.svg", isActive: false },
    { id: 5, name: "HeadPhones", icon: "/Category-Headphone.svg", isActive: false },
    { id: 6, name: "Gaming", icon: "/Category-Gamepad.svg", isActive: false },
  ];

  return (
    <div className="p-6">
      {/* Header Section */}
      <header className="text-center mb-6">
        <h2 className="text-lg font-bold">Browse By Category</h2>
        <p className="text-red-500 font-semibold text-sm">Categories</p>
      </header>

      {/* Categories Section */}
      <div className="flex justify-center space-x-4 overflow-x-auto">
        {categories.map((category) => (
          <div
            key={category.id}
            className={`flex flex-col items-center border rounded-md p-4 w-28 transition-all ${
              category.isActive
                ? "bg-red-500 text-white border-red-500"
                : "bg-white text-gray-800 border-gray-300 hover:bg-red-500 hover:text-white hover:border-red-500"
            }`}
          >
            <img
              src={category.icon}
              alt={category.name}
              className="w-[170] h-[145] mb-2"
            />
            <p className="text-sm font-medium">{category.name}</p>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-6">
        <button className="border p-2 rounded-full shadow hover:bg-gray-100">
          &larr;
        </button>
        <button className="border p-2 rounded-full shadow hover:bg-gray-100">
          &rarr;
        </button>
      </div>
    </div>
  );
};

export default Categories;