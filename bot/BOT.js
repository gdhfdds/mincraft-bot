const mineflayer = require('mineflayer')

  
function createBot() {
  const bot = mineflayer.createBot({
    host: 'ip server', // IP السيرفر
    port: 47586 ,          // your server port 
    username: 'F society' // name your bot   
    // server primume : auth: 'microsoft'
  })

  bot.on('spawn', () => {
    console.log('✅ البوت دخل السيرفر وبقى أونلاين!')

    // يرسل رسائل في الشات كل دقيقة
    setInterval(() => {
      bot.chat('chat') //write whatever the bot writes 
      bot.chat('chat')
    }, 1800000)

    // jump after 2 sec    
    setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500) // stop after 0.5 sec    
    }, 2000)
  })

  // bot back    
  bot.on('end', () => {
    console.log('❌ تم فصل البوت! يحاول يدخل من جديد...')
    setTimeout(() => createBot(), 5000)
  })

  bot.on('kicked', (reason) => console.log('Kicked:', reason))
  bot.on('error', (err) => console.log('Error:', err))
}

createBot()

