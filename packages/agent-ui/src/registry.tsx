import type { ComponentType } from 'react'
import { Page } from './renderer_components/Page'
import { Text } from './renderer_components/Text'
import { Button } from './renderer_components/Button'
import { Link } from './renderer_components/Link'
import { List } from './renderer_components/List'
import { Table } from './renderer_components/Table'
import { Unknown } from './renderer_components/Unknown'
import { Container } from './renderer_components/Container'
import { Form, FormField } from './renderer_components/Form'
import { TextInput, Textarea, Select, Checkbox, RadioGroup, Switch, NumberInput } from './renderer_components/Inputs'
import { Modal, Drawer, Popover } from './renderer_components/Overlay'
import { Tabs, Accordion, Breadcrumb, Pagination } from './renderer_components/Navigation'
import { Spinner, Skeleton, Progress, Alert, Toast, EmptyState } from './renderer_components/Feedback'
import { Card, Badge, Chip, Avatar, Tooltip, Image, Icon } from './renderer_components/DataDisplay'

export type Registry = Record<string, ComponentType<any>>

export function getDefaultRegistry(): Registry {
  return {
    page: Page,
    text: Text,
    button: Button,
    link: Link,
    list: List,
    table: Table,
    container: Container,
    form: Form as any,
    formField: FormField as any,
    textInput: TextInput as any,
    textarea: Textarea as any,
    select: Select as any,
    checkbox: Checkbox as any,
    radioGroup: RadioGroup as any,
    switch: Switch as any,
    numberInput: NumberInput as any,
    modal: Modal as any,
    drawer: Drawer as any,
    popover: Popover as any,
    tabs: Tabs as any,
    accordion: Accordion as any,
    breadcrumb: Breadcrumb as any,
    pagination: Pagination as any,
    spinner: Spinner as any,
    skeleton: Skeleton as any,
    progress: Progress as any,
    alert: Alert as any,
    toast: Toast as any,
    emptyState: EmptyState as any,
    card: Card as any,
    badge: Badge as any,
    chip: Chip as any,
    avatar: Avatar as any,
    tooltip: Tooltip as any,
    image: Image as any,
    icon: Icon as any,
    unknown: Unknown,
  }
} 