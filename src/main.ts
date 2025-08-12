import './css/style.css'
import FullList from './model/FullList'
import ListItem from './model/ListItem'
import ListTemplate from './templates/ListTemplate'





const initApp = () => {
  const fullList = FullList.instance
  const template = ListTemplate.instance

  const itemEntryForm = document.getElementById('itemEntryForm') as HTMLFormElement
  itemEntryForm.addEventListener('submit', (event) => {
    event.preventDefault()

    const input = document.getElementById('newItem') as HTMLInputElement
    const newEntryText = input.value.trim()
    if (!newEntryText) return

    const itemId = fullList.list.length ? parseInt(fullList.list[fullList.list.length - 1].id) + 1 : 1

    const newItem = new ListItem(itemId.toString(), newEntryText)

    fullList.addItem(newItem)

    template.render(fullList)
    input.select() 
  })

  const clearItems = document.getElementById('clearItemsButton') as HTMLButtonElement
  clearItems.addEventListener('click', () => {
    fullList.clearList()
    template.clear()
  })

  fullList.load()
  template.render(fullList)
}

document.addEventListener('DOMContentLoaded', initApp)