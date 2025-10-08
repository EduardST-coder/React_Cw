![alt text](C:\Users\ПК\address-book\image.png)


App holds the global state: entries[] and query.

AddressForm → App: when the form is submitted, it calls onAdd(entry) to append a new contact to entries.

App → AddressTable: App passes the filtered list as items.

AddressTable → App: inline edit triggers onEdit(id, patch) to update a row in entries.

SearchBar ↔ App: App passes value={query}; the search input calls onChange(query) to update query.

Solid arrows = data/handlers; dashed arrows = props flowing down (controlled components).




Lifting State Up — список entries та query зберігаються у App, спільні для форми, пошуку й таблиці.

Controlled Components — інпути у AddressForm, SearchBar і режимі редагування керуються станом (value + onChange).

Callback Props (Inversion of Control) — AddressForm → onAdd, AddressTable → onEdit, SearchBar → onChange піднімають події до App.

Unidirectional Data Flow — дані течуть зверху вниз через props, а зміни піднімаються колбеками.

Immutable State Updates — оновлення масиву через map/spread (setEntries(prev => ...)) без мутацій.

Derived/Selector State — мемоізована вибірка filtered через useMemo (похідний стан від entries і query).

Inline Editing Pattern — локальний draft у таблиці для редагування рядка з валідацією перед збереженням.

Empty State & Validation UX — «No data to display» та помилки під полями (червоним).



