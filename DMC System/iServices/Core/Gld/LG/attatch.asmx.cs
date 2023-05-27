using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using System.Xml.Linq;
using System.Text;
using System.Threading.Tasks;
using System.IO;
using System.Drawing;
using System.Drawing.Imaging;
using System.Reflection.Emit;
using DMC_System.iServices.Core.Sal;
using DMC_System.iServices.Core.Wrm;
using System.Web.Services.Description;
using DMC_System.iServices.Users;
using iCore.GLD;
using System.Diagnostics;
using System.Runtime.CompilerServices;
using System.Runtime.Remoting.Messaging;
using System.ServiceModel.Channels;
using iCore.Web.ToJson;

namespace DMC_System.iServices.Core.Gld.LG
{
    /// <summary>
    /// Summary description for File_Upload
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class attatch : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public string NoofRecord { get; private set; }

        public attatch()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string UploadAttachment()
        {
            string result = "";

            System.String iLang = this.LanguageCode;


            int v = HttpContext.Current.Request.Form.Keys.Count;
            string[] Value = new string[v];

            for (int V = 0; V < v; V++)
            {
                Value[V] = HttpContext.Current.Request.Form[V];
            }

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Value[0];
            string ClientMachineName = Value[1];
            string UserName = Value[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;

            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;

                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;

            }
            #endregion

            #region parameters
            //string result = "";
            System.Guid? iSession = null;
            //System.String iLang;
            System.Int32? iProcess = null;
            //System.Guid? ChartQID = null;

            System.Guid? ChartQID = null;
            if (Value[3] != null && Value[3].Length != 0)
                ChartQID = new Guid(Value[3]);

            System.Guid? iQID = null;

            System.Guid? BankAccountQID = null;
            if (Value[4] != null && Value[4].Length != 0)
                BankAccountQID = new Guid(Value[4]);

            System.String Bank = null;
            if (Value[5] != null && Value[5].Length != 0)
                Bank = Value[5];

            System.Guid? iAccountQID = null;
            if (Value[6] != null && Value[6].Length != 0)
                iAccountQID = new Guid(Value[6]);
            // System.Guid? BankAccountQID = null;

            System.Guid? AccountantQID = null;
            if (Value[7] != null && Value[7].Length != 0)
                AccountantQID = new Guid(Value[7]);
            // System.Guid? BankAccountQID = null;
            //System.Guid? AccountantQID = null;

            //System.String OriginalFileName = null;
            //System.String NewFileName = null;
            System.Boolean? StopWithErrors = null;
            System.String Status = null;
            System.String Message = null;
            //Guid? iAccountQID = new Guid(Value[7]);
            //System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String iEntry = HttpContext.Current.User.Identity.Name;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "iGld-Bank-Files";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String orignalVirtualPath = "/iForms/GLD-Entries/Banking_statment/Files";
            System.String VirtualPath = orignalVirtualPath;
            #endregion

            //Guid? ObjectQID = new Guid(Value[3]);
            // Guid? iAccountQID = new Guid(Value[4]);

            //System.Data.DataRow iAcc;
            //if (HttpContext.Current.Session["iAcc"] == null)
            //{
            //    result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
            //    return;
            //}
            //else
            //{
            //    iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            //}
            //iAccountQID = (Guid)iAcc["iQID"];


            HttpFileCollection files = HttpContext.Current.Request.Files;
            iCore.GLD.iGld_Bank_Files Bank_Files = new iCore.GLD.iGld_Bank_Files(Hallmark);


            VirtualPath = HttpContext.Current.Server.MapPath(VirtualPath);

            System.IO.DirectoryInfo directoryInfo = new DirectoryInfo(VirtualPath);

            if (!directoryInfo.Exists)
                directoryInfo.Create();

            HttpPostedFile file = files[0];
            string fname;

            // Checking for Internet Explorer  
            if (HttpContext.Current.Request.Browser.Browser.ToUpper() == "IE" ||
                HttpContext.Current.Request.Browser.Browser.ToUpper() == "INTERNETEXPLORER")
            {
                string[] testfiles = file.FileName.Split(new char[] { '\\' });
                fname = testfiles[testfiles.Length - 1];
            }
            else
            {
                fname = file.FileName;
            }


            // Get the complete folder path and store the file inside it.
            System.IO.FileInfo info = new System.IO.FileInfo(fname);

            #region iCnt_Contacts_Sp_Ins
            try
            {
                Bank_Files.iGld_Bank_Files_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   ChartQID,
                   ref iQID,
                   BankAccountQID,
                   AccountantQID,
                   fname,
                   null,
                   StopWithErrors,
                   Status,
                   Message,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;

            }
            #endregion
            iMessageText = "Number of effected rows is " + Bank_Files.Rows.Count.ToString();

            string filename = directoryInfo + iQID.ToString() + ".csv";

            //fname = HttpContext.Current.Server.MapPath(filename);

            info = new System.IO.FileInfo(filename);

            if (info.Exists)
                info.Delete();

            file.SaveAs(filename);



            if (Bank == "BM-EG")
            {
                result = insertBMEG(ChartQID, iQID, AccountantQID, BankAccountQID, iAccountQID, filename);
            }
            else if (Bank == "CIB-EG")
            {
                result = insertCib(ChartQID, iQID, AccountantQID, BankAccountQID, iAccountQID, filename);
            }
            return result;


        }
        public string insertBMEG(Guid? ChartQID, Guid? iQID, Guid? AccountantQID, Guid? BankAccountQID, Guid? iAccountQID, String filename)
        {
            iCore.GLD.iGld_Bank_File_Details iGld_Bank_File_Details = new iCore.GLD.iGld_Bank_File_Details(Hallmark);
            String result = null;
            System.Boolean? StopWithErrors = false;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.String iEntry = HttpContext.Current.User.Identity.Name;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "iGld-Bank-Files";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            string[] csvlines = System.IO.File.ReadAllLines(filename);
            for (int i = 1; i < csvlines.Length; i++)
            {
                string[] rowData = csvlines[i].Split(',');
                
               
                //System.Guid? ChartQID= null;
                System.Guid? ProcessQID = iQID;
                System.Int32? DetailID = null;
                System.Guid? EntryQID = null;
                System.Int32? EntryDetailID = null;
                if (rowData[5].Length == 0)
                {
                    continue;
                }
                System.DateTime? EntryDate = null;
                if (rowData[5].Length != 0)
                {
                    string[] date = rowData[5].Split('/');
                    try
                    {
                        int d = Convert.ToInt32(date[0]);
                        int m = Convert.ToInt32(date[1]);
                        int y = Convert.ToInt32(date[2]);
                        EntryDate = new System.DateTime(y, m, d );
                    }
                    catch { continue; }
                }

                System.String Description0 = null;
                if (rowData[6].Length != 0)
                    Description0 = rowData[6];

                System.String InstrumentCode = null;
                if (rowData[7].Length != 0)
                    InstrumentCode = "Instrument Code: " + rowData[7];

                System.String ExternalRefNo = null;
                if (rowData[8].Length != 0)
                    ExternalRefNo = "External Ref No: " + rowData[8];

                System.String TransactionCode = null;
                if (rowData[9].Length != 0)
                    TransactionCode = "Transaction Code: " + rowData[9];

                System.String TranRefNo = null;
                if (rowData[10].Length != 0)
                    TranRefNo = "Tran Ref No: " + rowData[10];

                System.String ExecutedBranchName = null;
                if (rowData[11].Length != 0)
                    ExecutedBranchName = "Executed Branch Name: " + rowData[11];

                System.String ExecutedBranchCode = null;
                if (rowData[12].Length != 0)
                    ExecutedBranchCode = "Executed Branch Code: " + rowData[12];

                System.String Description = Description0 + "\n" + InstrumentCode + '\n' + "\n" + ExternalRefNo
                    + '\n' + TransactionCode + "\n" + TranRefNo + "\n" + ExecutedBranchName + "\n" + ExecutedBranchCode;

                System.String AccountiUID = null;
                if (rowData[13].Length != 0)
                    AccountiUID = rowData[13];

                System.String Impact = null;
                if (rowData[1].Length != 0)
                {
                    Impact = "C";
                }
                else
                {
                    Impact = "D";
                }


                System.Decimal? Value = null;
                try { 
                if (rowData[1].Length != 0)
                {
                    Value = decimal.Parse(rowData[1]);
                }
                else
                {
                    Value = decimal.Parse(rowData[2]); ;
                }
                }
                catch { continue; }

                System.Decimal? LocalValue = Value;
                System.Decimal? ImpactValue = Value;
                System.Decimal? ImpactLocalValue = Value;
                System.Guid? AccountQID = null;

                System.Guid? CurrencyQID = null;

                System.String CurrencyiUID = null;
                if (rowData[14].Length != 0)
                {
                    CurrencyiUID = rowData[14];
                }

                System.Byte? Exchange = null;

                System.Decimal? ExchangeValue = 1;
                try { 
                if (rowData[15].Length != 0)
                {
                    ExchangeValue = Convert.ToDecimal(rowData[15]);
                }
                }
                catch { continue;}

                System.String AnalyticaliUID = null;
                if (rowData[16].Length != 0) { 
                    AnalyticaliUID = rowData[16];
                }

                    System.Guid? AnalyticalQID = null;

                System.String AUnitiUID = null;
                if (rowData[17].Length != 0) {
                    AUnitiUID = rowData[17];
                }

                System.Guid? AUnitQID = null;

                System.String BankAccountiUID = null;
                //System.Guid? BankAccountQID= null;
                System.String Status = "In Progress";
                System.String Message = null;
                //System.Guid? iAccountQID = null;
               







                try
                {
                    iGld_Bank_File_Details.iGld_Bank_File_Details_Sp_Ins(
                       iSession,
                       iLang,
                       ref iProcess,
                       ChartQID,
                       ProcessQID,
                       ref DetailID,
                       EntryQID,
                       EntryDetailID,
                       EntryDate,
                       Description,
                       AccountiUID,
                       AccountantQID,
                       Impact,
                       AccountQID,
                       Value,
                       LocalValue,
                       ImpactValue,
                       ImpactLocalValue,
                       CurrencyQID,
                       CurrencyiUID,
                       Exchange,
                       ExchangeValue,
                       AnalyticaliUID,
                       AnalyticalQID,
                       AUnitiUID,
                       AUnitQID,
                       BankAccountiUID,
                       BankAccountQID,
                       Status,
                       Message,
                       iAccountQID,
                       iEntry,
                       iEntryTime,
                       iEntrySystem,
                       iEntryDevice,
                       iUser,
                       ref iMessage,
                       ref iMessageText);
                }
                catch (Exception e)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                    return result;

                }
                iMessageText = "Number of effected rows is " + iGld_Bank_File_Details.Rows.Count.ToString();

            }
            try
            {



                iGld_Bank_File_Details.iGld_Bank_Files_Sp_Proceed(
                   iSession,
                   iLang,
                   ref iProcess,
                   ChartQID,
                   iQID,
                   StopWithErrors,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   iMessageText);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            iMessageText = "Number of effected rows is " + iGld_Bank_File_Details.Rows.Count.ToString();
            result = iGld_Bank_File_Details_Sp_Qry(ChartQID, iQID, iAccountQID);
            return result;

            
        }

        public string insertCib(Guid? ChartQID, Guid? iQID, Guid? AccountantQID, Guid? BankAccountQID, Guid? iAccountQID, String filename)
        {
            String result = null;

            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Boolean? StopWithErrors = false;
            System.String iEntry = HttpContext.Current.User.Identity.Name;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "iGld-Bank-Files";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            iCore.GLD.iGld_Bank_File_Details iGld_Bank_File_Details = new iCore.GLD.iGld_Bank_File_Details(Hallmark);


            string[] csvlines = System.IO.File.ReadAllLines(filename);
            for (int i = 1; i < csvlines.Length; i++)
            {
                string[] rowData = csvlines[i].Split(',');
                //String result = null;
               // System.Guid? iSession = null;
                //System.String iLang = this.LanguageCode;

                //System.String iLang= null;
               // System.Int32? iProcess = null;
                //System.Guid? ChartQID= null;
                System.Guid? ProcessQID = iQID;
                System.Int32? DetailID = null;
                System.Guid? EntryQID = null;
                System.Int32? EntryDetailID = null;
                if (rowData[1].Length == 0)
                {
                    continue;
                }
                System.DateTime? EntryDate = null;
                if (rowData[1].Length != 0)
                {
                    string[] date = rowData[1].Split('/');
                    try
                    {
                        int d = Convert.ToInt32(date[0]);
                        int m = Convert.ToInt32(date[1]);
                        int y = Convert.ToInt32(date[2]);
                        EntryDate = new System.DateTime(y, m, d);
                    }
                    catch { continue; }
                }

                System.String Description0 = null;
                if (rowData[3].Length != 0)
                    Description0 = rowData[3];

                System.String BackOfficeReference = null;
                if (rowData[2].Length != 0)
                    BackOfficeReference = "BackOffice Reference: " + rowData[2];

                System.String RelatedReference = null;
                if (rowData[4].Length != 0)
                    RelatedReference = "Related Reference: " + rowData[4];

                System.String ChequeNumber = null;
                if (rowData[5].Length != 0)
                    ChequeNumber = "Cheque Number: " + rowData[5];
                

                System.String Description = Description0 + "\n" + BackOfficeReference + '\n' + "\n" + RelatedReference
                    + '\n' + ChequeNumber;

                System.String AccountiUID = null;
                if (rowData[9].Length != 0)
                    AccountiUID = rowData[9];

                System.String Impact = null;
                if (rowData[6].Length != 0)
                {
                    Impact = "C";
                }
                else
                {
                    Impact = "D";
                }


                System.Decimal? Value = null;
                try
                {
                    if (rowData[6].Length != 0)
                    {
                        Value = decimal.Parse(rowData[6]);
                    }
                    else
                    {
                        Value = decimal.Parse(rowData[7]); ;
                    }
                }
                catch { continue; }

                System.Decimal? LocalValue = Value;
                System.Decimal? ImpactValue = Value;
                System.Decimal? ImpactLocalValue = Value;
                System.Guid? AccountQID = null;

                System.Guid? CurrencyQID = null;

                System.String CurrencyiUID = null;
                if (rowData[10].Length != 0)
                {
                    CurrencyiUID = rowData[10];
                }

                System.Byte? Exchange = null;

                System.Decimal? ExchangeValue = 1;
                try
                {
                    if (rowData[11].Length != 0)
                    {
                        ExchangeValue = Convert.ToDecimal(rowData[11]);
                    }
                }
                catch { continue; }

                System.String AnalyticaliUID = null;
                if (rowData[12].Length != 0)
                {
                    AnalyticaliUID = rowData[12];
                }

                System.Guid? AnalyticalQID = null;

                System.String AUnitiUID = null;
                if (rowData[13].Length != 0)
                {
                    AUnitiUID = rowData[13];
                }

                System.Guid? AUnitQID = null;

                System.String BankAccountiUID = null;
                //System.Guid? BankAccountQID= null;
                System.String Status = "In Progress";
                System.String Message = null;
                //System.Guid? iAccountQID = null;
                //System.String iEntry = HttpContext.Current.User.Identity.Name;
                //System.DateTime? iEntryTime = DateTime.Now;
                //System.String iEntrySystem = "iGld-Bank-Files";
                //System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
                //System.String iUser = null;
                //System.Int32? iMessage = null;
                //System.String iMessageText = null;







                try
                {
                    iGld_Bank_File_Details.iGld_Bank_File_Details_Sp_Ins(
                       iSession,
                       iLang,
                       ref iProcess,
                       ChartQID,
                       ProcessQID,
                       ref DetailID,
                       EntryQID,
                       EntryDetailID,
                       EntryDate,
                       Description,
                       AccountiUID,
                       AccountantQID,
                       Impact,
                       AccountQID,
                       Value,
                       LocalValue,
                       ImpactValue,
                       ImpactLocalValue,
                       CurrencyQID,
                       CurrencyiUID,
                       Exchange,
                       ExchangeValue,
                       AnalyticaliUID,
                       AnalyticalQID,
                       AUnitiUID,
                       AUnitQID,
                       BankAccountiUID,
                       BankAccountQID,
                       Status,
                       Message,
                       iAccountQID,
                       iEntry,
                       iEntryTime,
                       iEntrySystem,
                       iEntryDevice,
                       iUser,
                       ref iMessage,
                       ref iMessageText);
                }
                catch (Exception e)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                    return result;
                }

                iMessageText = "Number of effected rows is " + iGld_Bank_File_Details.Rows.Count.ToString();

            }
            try
            {
                


                iGld_Bank_File_Details.iGld_Bank_Files_Sp_Proceed(
                   iSession,
                   iLang,
                   ref iProcess,
                   ChartQID,
                   iQID,
                   StopWithErrors,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   iMessageText);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            iMessageText = "Number of effected rows is " + iGld_Bank_File_Details.Rows.Count.ToString();
            result = iGld_Bank_File_Details_Sp_Qry(ChartQID, iQID, iAccountQID);
            return result;

        }



        public string iGld_Bank_File_Details_Sp_Qry(Guid? ChartQID, Guid? iQID, Guid? iAccountQID)
        {
            string result = "";
            //languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.Guid? AccountantQID = null;
            System.Guid? AccountQID = null;
            System.Guid? CurrencyQID = null;
            System.Guid? AnalyticalQID = null;
            System.Guid? AUnitQID = null;
            System.Guid? BankAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;


            //System.Data.DataRow iAcc;
            //if (HttpContext.Current.Session["iAcc"] == null)
            //{
            //    result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
            //    return result;
            //}
            //else
            //{
            //    iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            //    iAccountQID = (Guid)iAcc["iQID"];
            //}
            #endregion

            iCore.GLD.iGld_Bank_File_Details iGld_Bank_File_Details = new iCore.GLD.iGld_Bank_File_Details(Hallmark);

            #region Cheques
            try
            {
                #region iGld_Bank_File_Details_Sp_Qry  
                iGld_Bank_File_Details.iGld_Bank_File_Details_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ChartQID,
                                                    iQID,
                                                    AccountantQID,
                                                    AccountQID,
                                                    CurrencyQID,
                                                    AnalyticalQID,
                                                    AUnitQID,
                                                    BankAccountQID,
                                                    iAccountQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    Top,
                                                    Where,
                                                    Keyword,
                                                    Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in iGld_Bank_File_Details.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 3;

                foreach (System.Data.DataColumn dc in iGld_Bank_File_Details.Columns)
                {
                    if (!AcceptQry(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Date"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName.Contains("Value"))
                    {
                        //System.Convert.ToDecimal(dc).ToString("N3");
                        //((Decimal)dc).ToString("N3");
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";
            return result;
        }
        bool AcceptQry(string name)
        {
            bool result = false;
            switch (name)
            {
                case "ChartQID": result = true; break;
                case "ProcessQID": result = true; break;
                case "DetailID": result = true; break;
                case "EntryQID": result = true; break;
                case "EntryDetailID": result = true; break;
                case "EntryDate": result = true; break;
                case "Description": result = true; break;
                case "AccountiUID": result = true; break;
                case "AccountantQID": result = true; break;
                case "Impact": result = true; break;
                case "AccountQID": result = true; break;
                case "Value": result = true; break;
                case "LocalValue": result = true; break;
                case "ImpactValue": result = true; break;
                case "ImpactLocalValue": result = true; break;
                case "CurrencyQID": result = true; break;
                case "CurrencyiUID": result = true; break;
                case "Exchange": result = true; break;
                case "ExchangeValue": result = true; break;
                case "AnalyticaliUID": result = true; break;
                case "AnalyticalQID": result = true; break;
                case "AUnitiUID": result = true; break;
                case "AUnitQID": result = true; break;
                case "BankAccountiUID": result = true; break;
                case "BankAccountQID": result = true; break;
                case "Status": result = true; break;
                case "Message": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "BankAccountQID_Description": result = true; break;
                case "AccountQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "AccountantQID_Note": result = true; break;
                case "AnalyticalQID_Name": result = true; break;
                case "AUnitQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
            }
            return result;
        }
    }


}

