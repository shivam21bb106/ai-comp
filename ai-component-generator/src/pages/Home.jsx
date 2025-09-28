import Navbar from "../components/Navbar";
import Select from 'react-select';

export default function Home() {



    const options = [
        { value: 'html-css', label: 'HTML + CSS' },
        { value: 'html-tailwind', label: 'HTML + Tailwind CSS' },
        { value: 'html-bootstrap', label: 'HTML + Bootstrap' },
        { value: 'html-css-js', label: 'HTML + CSS + JS' },
        { value: 'html-tailwind-bootstrap', label: 'HTML + Tailwind + Bootstrap' },
    ];


    return (<>

        <Navbar />


        <div className="flex items-center px-[100px] justify-between gap-[30px]">


            <div className="left w-[50%] h-[80vh] bg-[#141319] mt-5 p-[20px]">
                <h3 className="text-[20px] font-semibold sp-text ">Ai Component Generator</h3>
                <p className="text-[gray] mt-2 text-[16px] ">Describe your component and AI create let the Ai do the code </p>
                <p className='text-[15px] font-[700] mt-4'>Framework</p>

                <Select
                    className='mt-2'
                    options={options}
                    // value={frameWork}
                    styles={{
                        control: (base) => ({
                            ...base,
                            backgroundColor: "#111",
                            borderColor: "#333",
                            color: "#fff",
                            boxShadow: "none",
                            "&:hover": { borderColor: "#555" }
                        }),
                        menu: (base) => ({
                            ...base,
                            backgroundColor: "#111",
                            color: "#fff"
                        }),
                        option: (base, state) => ({
                            ...base,
                            backgroundColor: state.isSelected
                                ? "#333"
                                : state.isFocused
                                    ? "#222"
                                    : "#111",
                            color: "#fff",
                            "&:active": { backgroundColor: "#444" }
                        }),
                        singleValue: (base) => ({ ...base, color: "#fff" }),
                        placeholder: (base) => ({ ...base, color: "#aaa" }),
                        input: (base) => ({ ...base, color: "#fff" })
                    }}
                    onChange={(selected) => setFrameWork(selected)}
                />
                <p className='text-[15px] font-[700] mt-5'>Describe your Component</p>
                <textarea className="w-full min-h-[200px] bg-[#09090B] mt-3 rounded-xl" placeholder="Describe your Components in Details and let Ai do the job"></textarea>
            </div>
            <div className="left w-[50%] h-[80vh] bg-[#141319] mt-10"></div>



        </div>

    </>)
}