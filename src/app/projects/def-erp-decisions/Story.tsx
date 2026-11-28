/** How the new platform is organised. */
import styles from './Story.module.css';

type Tag = 'New' | 'Rebuilt';
type Module = { name: string; tag?: Tag; pages: string[]; main?: boolean };
/** The product's own navigation. */
const GROUPS: { name: string; modules: Module[] }[] = [
  { name: 'Operations', modules: [
    { name: 'Sales', tag: 'New', main: true, pages: ['Product sales', 'Sales orders', 'Deliveries', 'Returns', 'Sales stats'] },
    { name: 'Inventory', tag: 'Rebuilt', pages: ['Stock overview', 'Stock movements', 'Stocktake', 'Write-offs'] },
    { name: 'Products', tag: 'Rebuilt', pages: ['Product list', 'Categories', 'Brands'] },
    { name: 'Procurement', tag: 'New', pages: ['Workspace', 'Replenishment', 'Inbound records', 'Purchase returns', 'Suppliers', 'Procurement Agent'] },
  ] },
  { name: 'Customers & finance', modules: [
    { name: 'Finance', tag: 'New', pages: ['Invoices', 'Sales ledger', 'Customer accounts', 'Receipt review', 'Finance ledger'] },
    { name: 'Customers', tag: 'Rebuilt', pages: ['Customer list', 'Top customers', 'Tier settings'] },
  ] },
  { name: 'Channels & system', modules: [
    { name: 'Mini-program', tag: 'Rebuilt', pages: ['Storefront builder', 'Marketing', 'Store accounts'] },
    { name: 'Overview', pages: ['A dashboard for each role'] },
    { name: 'Settings', pages: ['Users', 'Employees', 'Roles & permissions', 'Audit log'] },
  ] },
];

/** A tree: the platform, its three groups, their modules, and each module's pages. */
export function InformationArchitecture() {
  return (
    <div className={styles.ia}>
      <div className={styles.tree}>
        <p className={styles.root}>One platform · one set of records</p>
        <ul className={styles.branches}>
          {GROUPS.map((group) => (
            // each group is as wide as the modules it carries
            <li key={group.name} style={{ flexGrow: group.modules.length }}>
              <p className={styles.groupName}>{group.name}</p>
              <ul className={styles.branches}>
                {group.modules.map((m) => (
                  <li key={m.name} style={{ flexGrow: 1 }}>
                    <div className={`${styles.module} ${m.main ? styles.main : ''}`}>
                      <p className={styles.moduleName}>{m.name}</p>
                      {m.tag ? <em className={m.tag === 'New' ? styles.new : styles.rebuilt}>{m.tag}</em> : null}
                    </div>
                    <ul className={`${styles.leaves} ${m.main ? styles.mainLeaves : ''}`}>
                      {m.pages.map((page) => <li key={page}><span>{page}</span></li>)}
                    </ul>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
