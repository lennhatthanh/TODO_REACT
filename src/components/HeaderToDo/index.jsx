import React from "react";

export default function HeaderToDo({ toDo }) {
    return (
        <div className="border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] w-full p-6 bg-cyan-300 flex flex-col items-center gap-5">
            <div className="text-2xl font-black text-center">MISSION PROGRESS</div>
            <div className="text-3xl font-black text-center">
                {toDo.length - toDo.filter((item) => item.status).length != 0 ? (
                    <div>
                        You've completed {toDo.filter((item) => item.status).length}/{toDo.length} tasks
                    </div>
                ) : (
                    <div className="text-green-500">ALL MISSIONS COMPLETE!</div>
                )}
            </div>
            <div className="border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-full bg-white">
                <div
                    className={`bg-green-400 h-8 text-center border-r-2 border-black font-black transition-all duration-500 flex items-center justify-center overflow-hidden`}
                    style={{ width: `${(toDo.filter((item) => item.status).length / toDo.length) * 100}%` }}
                >
                    {((toDo.filter((item) => item.status).length / toDo.length) * 100).toFixed(0) == 0
                        ? ""
                        : ((toDo.filter((item) => item.status).length / toDo.length) * 100).toFixed(0) + "%"}
                </div>
            </div>
            <div className="font-bold text-lg">
                {toDo.length - toDo.filter((item) => item.status).length == 0
                    ? "Ready for launch!"
                    : `${toDo.length - toDo.filter((item) => item.status).length} missions remaining`}
            </div>
        </div>
    );
}
