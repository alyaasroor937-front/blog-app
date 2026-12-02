import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>الصفحة اللي بتدوري عليها مش موجودة</p>
      <Link to="/">الرجوع للرئيسية</Link>
    </div>
  );
}

export default NotFound;