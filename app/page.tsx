"use client";

import { useState } from "react";
import {
  Book,
  Code,
  FileText,
  Layers,
  Search,
  ChevronRight,
  Lightbulb,
  BookOpen,
  Zap,
  Database,
} from "lucide-react";

export default function Home() {
  const [selectedSection, setSelectedSection] = useState<string>("intro");
  const [searchQuery, setSearchQuery] = useState("");

  const sections = [
    { id: "intro", name: "Introduction", icon: Book },
    { id: "basics", name: "TDL Basics", icon: BookOpen },
    { id: "objects", name: "Objects", icon: Layers },
    { id: "definitions", name: "Definitions", icon: FileText },
    { id: "functions", name: "Functions", icon: Code },
    { id: "collections", name: "Collections", icon: Database },
    { id: "examples", name: "Examples", icon: Lightbulb },
    { id: "advanced", name: "Advanced", icon: Zap },
  ];

  const content: Record<string, any> = {
    intro: {
      title: "Tally Definition Language (TDL)",
      description: "TDL is the development language for Tally Prime customization and extension.",
      sections: [
        {
          title: "What is TDL?",
          content:
            "TDL (Tally Definition Language) is a proprietary programming language used to customize and extend Tally Prime. It allows developers to create custom reports, forms, functions, and integrate external applications.",
        },
        {
          title: "Key Features",
          points: [
            "Object-oriented design with inheritance",
            "Built-in database connectivity",
            "Event-driven programming",
            "Native integration with Tally Prime",
            "Support for custom UI elements",
            "Powerful collection and aggregation capabilities",
          ],
        },
        {
          title: "File Structure",
          content:
            "TDL files have a .tcp extension and are loaded into Tally Prime through the TDL configuration. Multiple TDL files can be combined to create complex customizations.",
        },
      ],
    },
    basics: {
      title: "TDL Basics",
      description: "Core concepts and syntax of TDL programming",
      sections: [
        {
          title: "Basic Syntax",
          code: `[#Menu: Gateway of Tally]
    Add : Button : My Custom Button
    Item : My Custom Button : Display : My Report

[Button: My Custom Button]
    Key : Alt + F1
    Action : Display Report : My Report`,
        },
        {
          title: "Comments",
          code: `; Single line comment

;; Another comment style

/* Multi-line
   comment block */`,
        },
        {
          title: "Variables",
          code: `[Variable]
    MyVar : String : "Hello"
    Counter : Number : 0
    Amount : Amount : $$Value`,
        },
        {
          title: "Basic Structure",
          points: [
            "All definitions enclosed in square brackets [...]",
            "Attributes defined with colon separator",
            "Case-insensitive syntax",
            "Supports inheritance with 'Use' keyword",
            "Actions triggered by events",
          ],
        },
      ],
    },
    objects: {
      title: "TDL Objects",
      description: "Core objects used in TDL development",
      sections: [
        {
          title: "Form",
          content: "Forms are the primary UI containers in Tally",
          code: `[Form: MyCustomForm]
    Use : Name Form
    Parts : MyPart
    Local : Field : My Field

    [Part: MyPart]
        Line : MyLine

    [Line: MyLine]
        Field : My Field`,
        },
        {
          title: "Report",
          content: "Reports display data in tabular or structured format",
          code: `[Report: MyReport]
    Form : MyReportForm

[Form: MyReportForm]
    Use : DSP Template
    Parts : MyReportPart

[Part: MyReportPart]
    Line : MyReportLine
    Repeat : MyReportLine : MyCollection

[Line: MyReportLine]
    Field : Name Field, Amount Field`,
        },
        {
          title: "Collection",
          content: "Collections fetch and manipulate data",
          code: `[Collection: MyLedgers]
    Type : Ledger
    Filter : MyFilter

[System: Formula]
    MyFilter : $$IsLedger AND NOT $$IsEmpty:$$Name`,
        },
        {
          title: "Menu",
          content: "Menus provide navigation structure",
          code: `[#Menu: Gateway of Tally]
    Add : Key Item : My Menu : F : MyDisplay

[Menu: My Menu]
    Item : Option 1 : Display : Report1
    Item : Option 2 : Display : Report2`,
        },
      ],
    },
    definitions: {
      title: "Key Definitions",
      description: "Important definition types in TDL",
      sections: [
        {
          title: "Field Definition",
          code: `[Field: My Field]
    Use : Name Field
    Set as : $Name
    Set Always : Yes
    Width : 30
    Border : Thin Right`,
        },
        {
          title: "Line Definition",
          code: `[Line: My Line]
    Field : Field1, Field2, Field3
    Local : Field : Field1 : Info : "Enter Name"
    Right Field : Field3
    Space Top : 1`,
        },
        {
          title: "Part Definition",
          code: `[Part: My Part]
    Line : Header Line, Data Line
    Repeat : Data Line : My Collection
    Scroll : Vertical
    Border : Thin Box`,
        },
        {
          title: "System Formulas",
          code: `[System: Formula]
    MyFormula : $Name + " - " + $Address
    IsActive : $ClosingBalance > 0
    GetTotal : $$CollectionAmountTotal:MyCollection`,
        },
      ],
    },
    functions: {
      title: "TDL Functions",
      description: "Built-in functions and operators",
      sections: [
        {
          title: "String Functions",
          functions: [
            { name: "$$String", desc: "Convert to string", example: '$$String:$Amount' },
            { name: "$$Upper", desc: "Convert to uppercase", example: '$$Upper:$Name' },
            { name: "$$Lower", desc: "Convert to lowercase", example: '$$Lower:$Name' },
            { name: "$$Length", desc: "Get string length", example: '$$Length:$Name' },
            { name: "$$Left", desc: "Extract left characters", example: '$$Left:$Name:5' },
            { name: "$$Right", desc: "Extract right characters", example: '$$Right:$Name:3' },
          ],
        },
        {
          title: "Numeric Functions",
          functions: [
            { name: "$$Number", desc: "Convert to number", example: '$$Number:$Field' },
            { name: "$$Abs", desc: "Absolute value", example: '$$Abs:$Amount' },
            { name: "$$Round", desc: "Round number", example: '$$Round:$Amount:2' },
            { name: "$$AsAmount", desc: "Format as amount", example: '$$AsAmount:$Value' },
          ],
        },
        {
          title: "Date Functions",
          functions: [
            { name: "$$Date", desc: "Current date", example: '$$Date' },
            { name: "$$MonthName", desc: "Get month name", example: '$$MonthName:$Date' },
            { name: "$$YearOfDate", desc: "Extract year", example: '$$YearOfDate:$Date' },
            { name: "$$DateDifference", desc: "Days between dates", example: '$$DateDifference:$Date1:$Date2' },
          ],
        },
        {
          title: "Collection Functions",
          functions: [
            { name: "$$CollNumItems", desc: "Count items", example: '$$CollNumItems:MyCollection' },
            { name: "$$CollectionTotal", desc: "Sum field values", example: '$$CollectionTotal:Amount:MyCollection' },
            { name: "$$FilterValue", desc: "Get filtered value", example: '$$FilterValue:$Name:MyCollection' },
          ],
        },
        {
          title: "Logical Functions",
          functions: [
            { name: "$$IsEmpty", desc: "Check if empty", example: '$$IsEmpty:$Name' },
            { name: "$$IsEqual", desc: "Check equality", example: '$$IsEqual:$Name:"Cash"' },
            { name: "$$IsLessThan", desc: "Compare values", example: '$$IsLessThan:$Amount:1000' },
            { name: "IF THEN ELSE", desc: "Conditional logic", example: 'IF $$IsEmpty:$Name THEN "N/A" ELSE $Name' },
          ],
        },
      ],
    },
    collections: {
      title: "Collections",
      description: "Working with data collections in TDL",
      sections: [
        {
          title: "Basic Collection",
          code: `[Collection: All Ledgers]
    Type : Ledger
    Child Of : "Sundry Debtors"
    Belongs To : Yes
    Filter : Active Ledgers

[System: Formula]
    Active Ledgers : NOT $$IsEmpty:$ClosingBalance`,
        },
        {
          title: "Collection with Aggregation",
          code: `[Collection: Ledger Summary]
    Type : Ledger
    Compute : Total : Sum : $ClosingBalance
    Compute : Count : Count : $Name
    Compute : Average : Average : $ClosingBalance`,
        },
        {
          title: "Nested Collections",
          code: `[Collection: Groups With Ledgers]
    Type : Group
    Child Of : $$GroupSundryDebtors

[Collection: Ledgers Under Group]
    Type : Ledger
    Child Of : ##SVCurrentName
    By : Name : $Name`,
        },
        {
          title: "Collection Filters",
          code: `[Collection: Filtered Ledgers]
    Type : Ledger
    Filter : Complex Filter

[System: Formula]
    Complex Filter : ##SVFROMDATE <= $Date AND ##SVTODATE >= $Date AND $ClosingBalance > 0`,
        },
      ],
    },
    examples: {
      title: "Practical Examples",
      description: "Real-world TDL implementation examples",
      sections: [
        {
          title: "Custom Voucher Type",
          code: `[#Form: Voucher]
    Add : Button : My Custom Voucher

[Button: My Custom Voucher]
    Key : Ctrl + F1
    Action : Create : MyVoucherType

[#Voucher Type: MyVoucherType]
    Parent : Sales
    Abbr : MV
    Method Of Adjustment : As Invoice
    Category : Sales`,
        },
        {
          title: "Stock Report",
          code: `[Report: Stock Summary]
    Form : Stock Summary Form

[Form: Stock Summary Form]
    Use : DSP Template
    Parts : Stock Part

[Part: Stock Part]
    Line : Stock Line
    Repeat : Stock Line : Stock Items
    Scroll : Vertical

[Line: Stock Line]
    Field : Item Name, Quantity, Rate, Value

[Field: Item Name]
    Use : Name Field
    Set as : $Name

[Field: Quantity]
    Use : Number Field
    Set as : $ClosingBalance

[Field: Rate]
    Use : Amount Field
    Set as : $ClosingRate

[Field: Value]
    Use : Amount Field
    Set as : $ClosingBalance * $ClosingRate

[Collection: Stock Items]
    Type : Stock Item
    Filter : Has Stock

[System: Formula]
    Has Stock : $ClosingBalance > 0`,
        },
        {
          title: "Custom Menu with Validation",
          code: `[#Menu: Gateway of Tally]
    Item : Custom Reports : Call : My Reports Menu

[Menu: My Reports Menu]
    Item : Sales Report : Display : Sales Report
    Item : Purchase Report : Display : Purchase Report

[Report: Sales Report]
    Form : Sales Form
    Use : DSP Template

[Form: Sales Form]
    Parts : Sales Part

    On : Form Accept : Yes : Validate Sales

[System: Formula]
    Validate Sales : IF $$IsEmpty:##SVFromDate THEN ##SVFromDate := $$MonthStart:$$Date`,
        },
        {
          title: "Dynamic Field with Formula",
          code: `[Form: Invoice Form]
    Parts : Invoice Part

[Part: Invoice Part]
    Line : Total Line

[Line: Total Line]
    Field : Sub Total, Tax, Grand Total

[Field: Sub Total]
    Use : Amount Field
    Set as : $$CollectionTotal:Amount:Invoice Items

[Field: Tax]
    Use : Amount Field
    Set as : $$Value:$SubTotal * 0.18

[Field: Grand Total]
    Use : Amount Field
    Set as : $$Value:$SubTotal + $$Value:$Tax
    Style : Bold`,
        },
      ],
    },
    advanced: {
      title: "Advanced Topics",
      description: "Advanced TDL programming techniques",
      sections: [
        {
          title: "Action Handling",
          code: `[Form: My Form]
    On : Form Accept : Yes : Call : My Action
    On : Form Reject : Yes : Call : Reject Action
    On : Field Change : My Field : Yes : Call : Field Action

[Action: My Action]
    010 : Validate Data
    020 : Save Data
    030 : Display Message : "Saved Successfully"

[Action: Validate Data]
    If : $$IsEmpty:$Name
    010 : Msg Box : "Name is mandatory" : "Error"`,
        },
        {
          title: "Remote Collections",
          code: `[Collection: Remote Ledgers]
    Type : Ledger
    Source Collection : All Ledgers
    Walk : All Ledgers
    By : Name : $Name
    Aggr Compute : Total : Sum : $ClosingBalance`,
        },
        {
          title: "User-Defined Functions",
          code: `[Function: Calculate Discount]
    Parameter : Amount : Number
    Parameter : Rate : Number
    Returns : Number

    Variable : Discount : Number

    010 : Set : Discount : ##Amount * ##Rate / 100
    020 : Return : ##Discount

[System: Formula]
    MyDiscount : @@Calculate Discount:$Amount:10`,
        },
        {
          title: "Integration with External Data",
          code: `[System: File]
    Export File : "C:\\Export\\data.csv"

[Report: Export Report]
    Form : Export Form
    Set : SVExport : "CSV"
    Set : SVExportFile : @@Export File

[Form: Export Form]
    Use : DSP Template
    Parts : Export Part

    On : Form Accept : Yes : Export Data

[Part: Export Part]
    Line : Export Line
    Repeat : Export Line : Data Collection
    Scroll : Vertical`,
        },
        {
          title: "Multi-level Inheritance",
          code: `[Form: Base Form]
    Width : 100
    Height : 40

[Form: Template Form]
    Use : Base Form
    Border : Thin Box

[Form: My Custom Form]
    Use : Template Form
    Parts : Custom Part
    Local : Field : Custom Field`,
        },
      ],
    },
  };

  const renderContent = (section: any) => {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-tally-primary mb-3">{section.title}</h1>
          <p className="text-lg text-gray-600">{section.description}</p>
        </div>

        {section.sections.map((subsection: any, idx: number) => (
          <div key={idx} className="section-card">
            <h2 className="text-2xl font-semibold text-tally-secondary mb-4">
              {subsection.title}
            </h2>

            {subsection.content && <p className="text-gray-700 mb-4">{subsection.content}</p>}

            {subsection.code && (
              <div className="code-block">
                <pre className="whitespace-pre-wrap">{subsection.code}</pre>
              </div>
            )}

            {subsection.points && (
              <ul className="space-y-2">
                {subsection.points.map((point: string, pidx: number) => (
                  <li key={pidx} className="flex items-start">
                    <ChevronRight className="w-5 h-5 text-tally-accent mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            )}

            {subsection.functions && (
              <div className="space-y-3">
                {subsection.functions.map((func: any, fidx: number) => (
                  <div key={fidx} className="border-l-4 border-tally-accent pl-4 py-2">
                    <div className="font-mono font-semibold text-tally-primary">{func.name}</div>
                    <div className="text-gray-600 text-sm">{func.desc}</div>
                    <div className="code-block mt-2 text-xs">{func.example}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const filteredSections = sections.filter((section) =>
    section.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-tally-light to-white">
      {/* Header */}
      <header className="bg-tally-primary text-white shadow-lg">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Code className="w-10 h-10" />
              <div>
                <h1 className="text-3xl font-bold">Tally Prime TDL</h1>
                <p className="text-tally-light text-sm">Complete Development Guide</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 rounded-lg px-4 py-2">
              <Search className="w-5 h-5" />
              <input
                type="text"
                placeholder="Search sections..."
                className="bg-transparent border-none outline-none text-white placeholder-tally-light"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Sidebar */}
          <aside className="col-span-3">
            <div className="bg-white rounded-lg shadow-md p-4 sticky top-8">
              <h2 className="text-lg font-semibold text-tally-primary mb-4">Navigation</h2>
              <nav className="space-y-2">
                {filteredSections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setSelectedSection(section.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                        selectedSection === section.id
                          ? "bg-tally-primary text-white"
                          : "hover:bg-tally-light text-gray-700"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{section.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="col-span-9">
            <div className="bg-white rounded-lg shadow-md p-8">
              {renderContent(content[selectedSection])}
            </div>

            {/* Quick Reference Card */}
            <div className="mt-8 bg-gradient-to-r from-tally-primary to-tally-secondary rounded-lg shadow-md p-6 text-white">
              <h3 className="text-xl font-bold mb-3">Quick Reference</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-semibold">File Extension:</span> .tcp
                </div>
                <div>
                  <span className="font-semibold">Case Sensitivity:</span> No
                </div>
                <div>
                  <span className="font-semibold">Comment:</span> ; or /* */
                </div>
                <div>
                  <span className="font-semibold">Formula Prefix:</span> $$
                </div>
                <div>
                  <span className="font-semibold">Variable Prefix:</span> ##
                </div>
                <div>
                  <span className="font-semibold">Function Prefix:</span> @@
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-tally-dark text-white py-6 mt-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm">
            Tally Prime TDL Reference Guide - Learn to customize Tally Prime with TDL
          </p>
        </div>
      </footer>
    </div>
  );
}
