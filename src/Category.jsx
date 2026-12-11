import { TiThSmallOutline } from "react-icons/ti";
import { MdFreeBreakfast } from "react-icons/md";
import { TbSoupFilled } from "react-icons/tb";
import { GiNoodles } from "react-icons/gi";
import { MdFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";


const Categories=[

    {
        id:1,
        name:"All",
        icon:<TiThSmallOutline className="w-[60px] h-[60px] text-orange-600" />
    },
    {
        id:2,
        name:"breakfast",
        icon:<MdFreeBreakfast className="w-[60px] h-[60px] text-orange-600" />
    },
    {
        id:3,
        name:"soups",
        icon:<TbSoupFilled className="w-[60px] h-[60px] text-orange-600" />

    },
    {
        id:4,
        name:"pasta",
        icon:<GiNoodles className="w-[60px] h-[60px] text-orange-600" />
    },
    {
        id:5,
        name:"main_course",
        icon:<MdFoodBank className="w-[60px] h-[60px] text-orange-600" />
    },
    {
        id:6,
        name:"pizza",
        icon:<GiFullPizza  className="w-[60px] h-[60px] text-orange-600"/>
    },
    {
        id:7,
        name:"burger",
        icon:<GiHamburger  className="w-[60px] h-[60px] text-orange-600"/>

    }
]   
export default Categories