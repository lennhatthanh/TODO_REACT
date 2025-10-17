import { useEffect, useState } from "react";
import HeaderToDo from "./components/HeaderToDo";
import DialogToDo from "./components/DialogToDo";
import ItemToDo from "./components/ItemToDo";

function App() {
    const [toDos, setToDos] = useState(
        localStorage.getItem("tasks")
            ? JSON.parse(localStorage.getItem("tasks"))
            : [
                  { id: 1, title: "Sample Task", status: false },
                  { id: 2, title: "Another Task", status: false },
                  { id: 3, title: "More Tasks", status: false },
              ]
    );
    const [todo, setTodo] = useState({});
    const [title, setTitle] = useState("");
    const [openDialog, setOpenDialog] = useState(false);
    const handleOpenDialog = () => {
        setOpenDialog(true);
    };
    const [filter, setFilter] = useState("All");

    const [search, setSearch] = useState("");
    const checkSearch = () => {
        if(filter === "All"){
            return 
        }
    }
    const onSubmit = (todo) => {
        if (todo.id) {
            setToDos(toDos.map((item) => (item.id == todo.id ? { ...todo, title: todo.title } : item)));
        } else {
            setToDos([
                {
                    id: new Date().getTime(),
                    title: todo.title,
                    status: false,
                },
                ...toDos,
            ]);
        }
        setTodo({});
    };
    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(toDos));
    }, [toDos]);
    return (
        <div className="min-h-screen p-6  bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 overflow-hidden">
            <div className="max-w-2xl mx-auto bg-yellow-300 p-8 flex flex-col items-center border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-4xl font-black mb-2">FUTURE TO DO LIST</h3>
                <p className="mb-6 text-lg font-bold">Your mission control dashboard</p>
                <div className="w-full flex flex-col gap-6">
                    <HeaderToDo toDo={toDos} />
                    <div
                        onClick={() => {
                            handleOpenDialog();
                            setTitle("Add New Task");
                            // setTodo({});
                        }}
                        className="border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-1 duration-300 cursor-pointer   w-full p-4 bg-green-300 text-center text-xl font-black"
                    >
                        Add New Task
                    </div>
                    <div className="flex gap-4">
                        <button onClick={() => setFilter("All")} className="cursor-pointer border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-1 duration-300 flex-1 p-2">
                            All
                        </button>
                        <button onClick={() => setFilter("Active")} className="cursor-pointer border-3 bg-green-300 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-1 duration-300 flex-1 p-2">
                            Active
                        </button>
                        <button onClick={() => setFilter("Complete")} className="cursor-pointer border-3 bg-orange-300 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-1 duration-300 flex-1 p-2">
                            Complete
                        </button>
                    </div>
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        type="text"
                        placeholder="Search tasks..."
                        className="border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white outline-0 p-3"
                    />
                </div>
            </div>
            <div className="max-w-2xl mx-auto mt-6  flex flex-col gap-6">
                {toDos
                    .filter((todo) => todo.title.includes(search) && (filter === "All" ? true : (filter === "Active" ? todo.status == true : todo.status == false)))
                    .map((item) => {
                        return (
                            <ItemToDo
                                key={item.id}
                                item={item}
                                setToDos={setToDos}
                                toDos={toDos}
                                handleOpenDialog={handleOpenDialog}
                                setTitle={setTitle}
                                setTodo={setTodo}
                            />
                        );
                    })}
            </div>
            <DialogToDo open={openDialog} onOpenChange={setOpenDialog} title={title} todo={todo} onSubmit={onSubmit} />
        </div>
    );
}

export default App;
