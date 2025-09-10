function Footer() {
    return (
        <footer className="w-full py-6 bg-gray-950  mt-12 fixed">
            <div className="max-w-4xl flex justify-around mx-auto px-4 text-center">
                <div className="mb-4">
                    <ul className="flex justify-center gap-[20px]">
                        <li><a href="#" className="text-white">Home</a></li>
                        <li><a href="#" className="text-white">Movies</a></li>
                        <li><a href="#" className="text-white">About</a></li>
                        <li><a href="#" className="text-white">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <p className=" text-white">© Created by Grigor Ghazaryan</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer;