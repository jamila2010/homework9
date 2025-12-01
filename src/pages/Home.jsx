import { motion } from "motion/react"

function Home() {
  const ball = {
    width: 100,
    height: 100,
    backgroundColor: "#dd00ee",
    borderRadius: "50%",
}
  return (
    <div className="flex flex-col justify-center items-center">
   <div className="flex flex-col justify-center items-center text-center">
     <h1 className="text-[35px] font-bold text-center ">Welcome to Our Store!</h1>
     <h1 className="text-[30px] font-bold text-center ">Strength Store - Your Trusted Online Shop.</h1>
      <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
                duration: 0.4,
                scale: { type: "spring", visualDuration: 0.4, bounce: 0.5 },
            }}
            style={ball}
        />
   </div>
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sunt fuga corporis totam est odio illum mollitia quisquam et nemo. Nihil beatae recusandae, aspernatur reiciendis animi veniam hic consectetur earum optio iusto at odit sunt ducimus dignissimos ullam sed enim ratione esse ipsam dolorum laboriosam eum nulla autem! Cupiditate sapiente accusamus corrupti veniam nostrum quibusdam suscipit? Fugit, tempore ratione beatae quae rem culpa quaerat ea porro molestias facilis libero totam laudantium nemo numquam reprehenderit optio consectetur consequuntur sapiente magni magnam delectus nobis. Suscipit corporis doloribus debitis mollitia perferendis! Delectus, minus expedita. Expedita sit voluptatum corporis nemo quos aspernatur, eius nulla eligendi laborum distinctio deleniti eaque eveniet quisquam veritatis delectus libero est magni. Provident, odit? Laborum ipsam a iure illum mollitia. Esse tenetur, quidem earum ipsa veniam officia doloremque consectetur itaque fugiat minima mollitia natus modi aliquid sunt soluta atque qui eius inventore dolore beatae labore. Similique nemo blanditiis adipisci debitis ex neque itaque natus tempore velit vel, molestiae atque nihil dicta fugiat error amet? Blanditiis adipisci nesciunt architecto veritatis beatae eveniet totam nihil quae delectus recusandae voluptatibus, sint eos vero quam autem labore, hic quasi dolorum dolor voluptates itaque! Ad, dolore. Voluptatibus quasi rem qui quas explicabo similique cupiditate quis totam.</p>
    </div>
  )
}

export default Home
