# Docs @ Centreon
Welcome to the repo for our documentation. This is the source for	
[https://docs.centreon.com/](https://docs.centreon.com/).	

Feel free to send us pull requests and file issues. Our docs are completely	
open source and we deeply appreciate contributions from our community!

## Contributing

We value your documentation contributions, and we want to make it as easy
as possible to work in this repository. One of the first things to decide is
which branch to base your work on. If you get confused, just ask and we will
help. If a reviewer realizes you have based your work on the wrong branch, we'll
let you know so that you can rebase it.

To understand how the documentation is structured, you may have a look to the
 [Docusaurus project](https://docusaurus.io/).
We're using version 2.

### Pull request guidelines

Help us review your PRs more quickly by following these guidelines.

* Try not to touch a large number of files in a single PR if possible.

* Don't change whitespace or line wrapping in parts of a file you are not editing for other reasons. Make sure your text editor is not configured to automatically reformat the whole file when saving.


### Style guide

Try not to have lines over 80 characters. Use your best judgment, and try to follow the example 
set by the existing documentation.

### Diagrams

Draw diagrams as Mermaid code blocks rather than images: they can be reviewed
and translated like text, they follow the light and dark themes, and their
content stays readable by search engines and LLMs (the llms.txt export
writes them as `mermaid` code blocks).

````md
```mermaid
flowchart LR
  accTitle: Example of a distributed architecture
  accDescr: A central server with a remote server, which has a poller.

  central["Central server"]:::central
  remote1["Remote server 1"]:::remote
  poller1(["Poller 1"]):::poller

  central --- remote1
  remote1 --- poller1
```
````

* Give each node a class instead of colors: `central`, `remote`, `poller`,
  `database`, `component`, `question`, `answer` or `muted`. Colors are set
  once for all diagrams in `src/css/mermaid.css`.
* Draw what runs on a server in a group (`subgraph`) with a zone class:
  `class central centralZone` or `class poller pollerZone`.
* Describe the diagram with `accTitle` and `accDescr`: screen readers read them.
* Use readable node IDs (`central`, `remote1`), and keep the same IDs and
  structure in the English and French versions: only labels are translated.
* Prefer `flowchart LR` when a diagram has many nodes on one level: the page
  column is narrow.
* Preview diagrams with the [Mermaid live editor](https://mermaid.live).

#### Architecture diagrams

Mermaid places the boxes itself, and cannot draw a grid where some flows are
horizontal and others vertical. For an architecture diagram (servers, their
components and the flows between them), use the `ArchitectureDiagram`
component: you place each box on a grid, and the positions, the arrows and
the legend are computed for you.

```jsx
import ArchitectureDiagram from '@site/src/components/ArchitectureDiagram';

<ArchitectureDiagram
  title="Central server with a poller"
  description="What the diagram shows, in one paragraph."
  left={{ title: 'Users', items: [{ icon: 'users' }] }}
  zones={[
    { id: 'central', title: 'Central server', tone: 'blue' },
    { id: 'poller', title: 'Poller', tone: 'grey' },
  ]}
  nodes={[
    { id: 'web', zone: 'central', col: 1, row: 1, icon: 'globe', label: 'Web server' },
    { id: 'engine', zone: 'poller', col: 1, row: 1, icon: 'activity', label: 'Poller\nEngine' },
  ]}
  right={{ title: 'Monitored\nresources', items: [{ icon: 'server', label: 'Servers' }] }}
  flows={[
    { from: 'left', to: 'web', label: 'TCP 80/443' },
    { from: 'web', to: 'engine' },
    { from: 'engine', to: 'right', type: 'check', label: 'checks' },
  ]}
/>
```

* Zones are drawn from top to bottom. Their `tone` is `blue`, `grey`, `green`
  or `purple`.
* `col` and `row` start at 1 in each zone. `\n` starts a new line in a label.
* `left` and `right` are optional panels; `from: 'left'` and `to: 'right'`
  link a flow to them.
* A flow of `type: 'check'` is dashed. Write the port and protocol of a flow
  in its `label`.
* The arrows are routed for you: each one takes the simplest path at right
  angles, around the boxes, the zone titles and the other arrows. Place the
  boxes so that the main flows can be straight (same row or same column).
* Icons are listed in `src/components/ArchitectureDiagram/icons.js`.
* Keep the same IDs and grid in the English and French versions: only the
  texts are translated.
* Example: `installation/inside-centreon.md`.
