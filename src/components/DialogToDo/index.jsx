import React, { useEffect, useState } from "react";

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "../ui/input";

export default function DialogToDo({ open, onOpenChange, title, todo, onSubmit }) {
    const [toDo, setTodo] = useState({});
    console.log(toDo);

    useEffect(() => {
        if (todo) {
            setTodo(todo.id ? todo : {});
        }
    }, [todo]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px] bg-pink-200 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <DialogHeader>
                    <DialogTitle className={`text-2xl font-bold`}>{title}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4">
                    <div className="grid gap-3">
                        <Input
                            className="border-3 border-black"
                            id="name-1"
                            name="name"
                            defaultValue=""
                            value={toDo ? toDo.title : ""}
                            onChange={(e) => setTodo({ ...toDo, title: e.target.value })}
                        ></Input>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <button
                            className="cursor-pointer border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-1 duration-300 bg-green-300 rounded-lg font-bold text-sm py-1 px-4"
                            type="submit"
                            onClick={() => onSubmit(toDo)}
                        >
                            Save Task
                        </button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
