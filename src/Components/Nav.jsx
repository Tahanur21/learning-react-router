import Link from "./Links/Link";

const Nav = () => {
    const routes = [
  { id: 1, name: 'Home', path: '/' },
  { id: 2, name: 'About', path: '/about' },
  { id: 3, name: 'Services', path: '/services' },
  { id: 4, name: 'Contact', path: '/contact' },
  { id: 5, name: 'Blog Post', path: '/blog/:id' }
];


    return (
        <nav>
            <ul className="md:flex justify-center gap-4 mt-12">
            {
                routes.map(route=> 
                    <Link key={route.id} route={route}/>
                )
            }
            </ul>
        </nav>
    );
};

export default Nav;