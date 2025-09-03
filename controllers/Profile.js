const Profile = require("../models/Profile");
const User = require("../models/User");

exports.updateProfile = async (req, res) => {
  try {
    const { dateOfBirth = "", about = "", contactNumber, gender } = req.body;
    const id = req.user.id;
    if (!contactNumber || !gender || !id) {
      return res.status(400).json({
        success: false,
        message: "profile detail is required",
      });
    }
    const userDetail = await User.findById(id);
    const profileId = userDetail.additionalDetails;
    const profileData = Profile.findById(profileId);

    profileData.dateOfBirth = dateOfBirth;
    profileData.about = about;
    profileData.gender = gender;
    profileData.contactNumber = contactNumber;
    profileData.save();
    res.status(200).json({
      success: true,
      message: "Profile data is updated successfully!",
      profileData,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Unable to update user profile",
      error: error.message,
    });
  }
};

exports.deleteAccount = async (req,res)=>{
    try{
        const id= req.user.id;
        const userDetail= await User.findById(id);
        if(!userDetail){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }
        await Profile.findByIdAndDelete({_id:userDetail.additionalDetails});
        await User.findByIdAndDelete({_id:id});
        return res.status(200).json({
            success:true,
            message:"User delete successfully!"
        })
    }
    catch(error){
        console.log(error);
        res.status(500).json({
          success: false,
          message: "Unable to delete user",
          error: error.message,
        });
    }
}


exports.getAllUserDetail= async (req,res)=>{
    try{
        const id=req.user.id;
        const userDetail= await User.findById(id).populate("additionalDetails").exec();
        return res.status(200).json({
            success:false,
            message:"User data fetch successfully!",
            userDetail
        })
    }
    catch(error){
        console.log(error);
        res.status(500).json({
          success: false,
          message: "Unable to get user detail",
          error: error.message,
        });
    }
}