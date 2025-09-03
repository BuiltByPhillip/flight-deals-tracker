"use client"


import {Button} from "~/app/components/ui/core/button";

export function SearchBarMobile() {

    return (
      <div className="flex flex-col justify-center items-center bg-card rounded-3xl w-9/10 h-100">
          {/* Top section*/}
          <div>
              <div>Departure</div>
              <div>Arrival</div>
              <div className="grid grid-cols-2 gap-4">
                  <div className="grid col-span-1">Start Date</div>
                  <div className="grid col-span-1">End Date</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                  <div className="grid col-span-1">Target Price</div>
                  <div className="grid col-span-1">Flight Type</div>
              </div>
          </div>

          {/* Bottom Section */}
          <div className="w-full">
              <Button variant="searchIcon" className="w-full bg-green-500">Search</Button>
          </div>
      </div>
    );
}