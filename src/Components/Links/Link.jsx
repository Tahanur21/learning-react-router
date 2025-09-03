
const Link = ({route}) => {
    return (
        <div>
        <li key={route.id}>
            <a className="btn" href={route.path}>{route.name}</a>
        </li>
        </div>
    );
};


export default Link;