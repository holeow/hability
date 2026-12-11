Composite components are [[Component]]s that contain multiple other components in them.

They must directly extend the class [[Component]] and call the super constructor with a false as parameter so the super constructor doesn't instantly call createComponent(). At the end on the constructor call an extended createComponent(), and in the beginning of this createComponent() call super.createComponent(). Then, populate the composite component with other Components by using this.addComponent().

You should add fields to the composite component making you able to call the child components.

[[Page Component]]s are Composite Components.

An exemple of composite component can be [[Component_QuestComponent]].