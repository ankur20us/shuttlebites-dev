import React, { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { 
  Save, 
  Plus, 
  Edit2, 
  Trash2,
  X,
  Calendar,
  Clock
} from "lucide-react";
import AdminLayout from "../components/AdminLayout";
import { mockCafeInfo, mockEvents } from "../mock";
import { toast } from "../components/ui/use-toast";

const AdminSettings = () => {
  const [cafeInfo, setCafeInfo] = useState(mockCafeInfo);
  const [events, setEvents] = useState(mockEvents);
  const [showEventModal, setShowEventModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    image: "",
    isActive: true
  });

  const handleCafeInfoChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setCafeInfo(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setCafeInfo(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleEventFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEventForm({
      ...eventForm,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const saveCafeInfo = () => {
    // Mock save - in real app this would be an API call
    toast({
      title: "Settings Saved",
      description: "Cafe information has been updated successfully."
    });
  };

  const resetEventForm = () => {
    setEventForm({
      title: "",
      description: "",
      date: "",
      time: "",
      image: "",
      isActive: true
    });
    setEditingEvent(null);
    setShowEventModal(false);
  };

  const handleEventSubmit = (e) => {
    e.preventDefault();
    
    const newEvent = {
      ...eventForm,
      id: editingEvent ? editingEvent.id : Date.now()
    };

    if (editingEvent) {
      setEvents(prev => prev.map(event => 
        event.id === editingEvent.id ? newEvent : event
      ));
      toast({
        title: "Event Updated",
        description: `${newEvent.title} has been updated successfully.`
      });
    } else {
      setEvents(prev => [...prev, newEvent]);
      toast({
        title: "Event Added",
        description: `${newEvent.title} has been added successfully.`
      });
    }

    resetEventForm();
  };

  const handleEditEvent = (event) => {
    setEventForm({
      title: event.title,
      description: event.description,
      date: event.date,
      time: event.time,
      image: event.image,
      isActive: event.isActive
    });
    setEditingEvent(event);
    setShowEventModal(true);
  };

  const handleDeleteEvent = (id) => {
    setEvents(prev => prev.filter(event => event.id !== id));
    toast({
      title: "Event Deleted",
      description: "Event has been removed successfully."
    });
  };

  const toggleEventStatus = (id) => {
    setEvents(prev => prev.map(event => 
      event.id === id ? { ...event, isActive: !event.isActive } : event
    ));
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-text-base">Cafe Settings</h1>
          <p className="text-text-subtle-light">
            Manage your cafe information and special events
          </p>
        </div>

        {/* Cafe Information */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-text-base">Cafe Information</h2>
            <Button onClick={saveCafeInfo} className="flex items-center space-x-2">
              <Save size={16} />
              <span>Save Changes</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name">Cafe Name</Label>
              <Input
                id="name"
                name="name"
                value={cafeInfo.name}
                onChange={handleCafeInfoChange}
              />
            </div>

            <div>
              <Label htmlFor="tagline">Tagline</Label>
              <Input
                id="tagline"
                name="tagline"
                value={cafeInfo.tagline}
                onChange={handleCafeInfoChange}
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                rows={3}
                value={cafeInfo.description}
                onChange={handleCafeInfoChange}
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                value={cafeInfo.phone}
                onChange={handleCafeInfoChange}
              />
            </div>

            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={cafeInfo.email}
                onChange={handleCafeInfoChange}
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="address">Service Area</Label>
              <Input
                id="address"
                name="address"
                value={cafeInfo.address}
                onChange={handleCafeInfoChange}
              />
            </div>

            <div>
              <Label htmlFor="hours.weekdays">Weekday Hours</Label>
              <Input
                id="hours.weekdays"
                name="hours.weekdays"
                value={cafeInfo.hours.weekdays}
                onChange={handleCafeInfoChange}
                placeholder="9:00 AM - 10:00 PM"
              />
            </div>

            <div>
              <Label htmlFor="hours.weekends">Weekend Hours</Label>
              <Input
                id="hours.weekends"
                name="hours.weekends"
                value={cafeInfo.hours.weekends}
                onChange={handleCafeInfoChange}
                placeholder="10:00 AM - 11:00 PM"
              />
            </div>
          </div>
        </Card>

        {/* Special Events */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-text-base">Special Events</h2>
            <Button 
              onClick={() => setShowEventModal(true)}
              className="flex items-center space-x-2"
            >
              <Plus size={16} />
              <span>Add Event</span>
            </Button>
          </div>

          <div className="space-y-4">
            {events.map((event) => (
              <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-semibold text-text-base">{event.title}</h3>
                    <Badge variant={event.isActive ? "default" : "secondary"}>
                      {event.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <p className="text-text-subtle-light text-sm mb-2">{event.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-text-subtle-light">
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{new Date(event.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>{event.time}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleEventStatus(event.id)}
                  >
                    {event.isActive ? "Deactivate" : "Activate"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEditEvent(event)}
                  >
                    <Edit2 size={14} />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteEvent(event.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
            ))}

            {events.length === 0 && (
              <div className="text-center py-8">
                <p className="text-text-subtle-light">No events added yet.</p>
                <Button 
                  onClick={() => setShowEventModal(true)}
                  variant="outline"
                  className="mt-2"
                >
                  Add Your First Event
                </Button>
              </div>
            )}
          </div>
        </Card>

        {/* Event Modal */}
        {showEventModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-text-base">
                    {editingEvent ? "Edit Event" : "Add New Event"}
                  </h2>
                  <Button variant="ghost" size="sm" onClick={resetEventForm}>
                    <X size={16} />
                  </Button>
                </div>

                <form onSubmit={handleEventSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="title">Event Title *</Label>
                    <Input
                      id="title"
                      name="title"
                      required
                      value={eventForm.title}
                      onChange={handleEventFormChange}
                      placeholder="Enter event title"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      name="description"
                      required
                      rows={3}
                      value={eventForm.description}
                      onChange={handleEventFormChange}
                      placeholder="Enter event description"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date">Date *</Label>
                      <Input
                        id="date"
                        name="date"
                        type="date"
                        required
                        value={eventForm.date}
                        onChange={handleEventFormChange}
                      />
                    </div>
                    <div>
                      <Label htmlFor="time">Time *</Label>
                      <Input
                        id="time"
                        name="time"
                        required
                        value={eventForm.time}
                        onChange={handleEventFormChange}
                        placeholder="10:00 AM - 2:00 PM"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="image">Event Image URL</Label>
                    <Input
                      id="image"
                      name="image"
                      type="url"
                      value={eventForm.image}
                      onChange={handleEventFormChange}
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>

                  <div>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        name="isActive"
                        checked={eventForm.isActive}
                        onChange={handleEventFormChange}
                        className="rounded"
                      />
                      <span className="text-sm">Active Event</span>
                    </label>
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <Button type="submit" className="flex-1">
                      {editingEvent ? "Update Event" : "Add Event"}
                    </Button>
                    <Button type="button" variant="outline" onClick={resetEventForm}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            </Card>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;